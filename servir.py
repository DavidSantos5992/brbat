"""Servidor da demonstração local BR BAT. Execute com python3 servir.py."""
import json
import os
import re
from functools import partial
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlsplit

SITE = Path(__file__).resolve().parent / "dist"


class SiteHandler(SimpleHTTPRequestHandler):
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".webp": "image/webp",
        ".woff2": "font/woff2",
        ".woff": "font/woff",
        ".mjs": "text/javascript",
    }

    def list_directory(self, path):
        self.send_error(HTTPStatus.NOT_FOUND)
        return None

    def send_head(self):
        url = urlsplit(self.path)
        route = unquote(url.path)
        if re.fullmatch(r"/(?:page/\d+/)?", route) and "s" in parse_qs(url.query, keep_blank_values=True):
            self.path = "/local/search.html"
            return super().send_head()
        destination = self.server.redirects.get(route)
        if destination:
            self.send_response(HTTPStatus.FOUND)
            self.send_header("Location", destination)
            self.end_headers()
            return None
        if not Path(self.translate_path(self.path)).exists():
            error_page = SITE / "404.html"
            if error_page.exists() and "text/html" in self.headers.get("Accept", ""):
                self.send_response(HTTPStatus.NOT_FOUND)
                self.send_header("Content-Type", "text/html; charset=utf-8")
                self.send_header("Content-Length", str(error_page.stat().st_size))
                self.end_headers()
                return error_page.open("rb")
        return super().send_head()

    def do_POST(self):
        # All demo interactions run in the browser. Discard production plugin calls.
        self.send_response(HTTPStatus.NO_CONTENT)
        self.end_headers()


def main():
    port = int(os.environ.get("PORT", "4173"))
    with ThreadingHTTPServer(("127.0.0.1", port), partial(SiteHandler, directory=str(SITE))) as server:
        routes = SITE.parent / "redirecionamentos.json"
        server.redirects = json.loads(routes.read_text()) if routes.exists() else {}
        print(f"BR BAT local em http://127.0.0.1:{port}/", flush=True)
        server.serve_forever()


if __name__ == "__main__":
    main()
