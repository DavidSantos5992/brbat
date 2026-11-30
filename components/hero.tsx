"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "@phosphor-icons/react";
import { batteryLines } from "@/lib/content";
import { QuoteLink } from "./quote-link";

export function Hero() {
  const [active, setActive] = useState(0);
  const [autoPlay, setAutoPlay] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(false);
  const slide = batteryLines[active];

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    setAutoPlay(!media.matches);
    const onMotionChange = () => { if (media.matches) setAutoPlay(false); };
    const onVisibilityChange = () => setHidden(document.hidden);
    media.addEventListener("change", onMotionChange);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => {
      media.removeEventListener("change", onMotionChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  useEffect(() => {
    if (!autoPlay || hovered || focused || hidden) return;
    const timer = window.setInterval(() => setActive((index) => (index + 1) % batteryLines.length), 7000);
    return () => window.clearInterval(timer);
  }, [autoPlay, hovered, focused, hidden, active]);

  function move(direction: number) {
    setActive((index) => (index + direction + batteryLines.length) % batteryLines.length);
  }

  return (
    <section
      className="hero"
      aria-label="Soluções em baterias"
      aria-roledescription="carrossel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div className="hero-stage">
        <div className="hero-images" aria-hidden="true">
          {batteryLines.map((item, index) => (
            <div key={item.application} className={`hero-image hero-image-${item.application} ${index === active ? "is-active" : ""}`}>
              <Image src={item.image} alt="" fill sizes="(max-width: 767px) 100vw, 65vw" priority={index === 0} loading="eager" />
            </div>
          ))}
        </div>
        <div className="container hero-content" aria-live={autoPlay && !focused ? "off" : "polite"} aria-atomic="true">
          <div className="hero-copy" key={slide.application}>
            <h1>{slide.title}</h1>
            <p>{slide.description}</p>
            <QuoteLink application={slide.application} className="button button-red">
              {slide.cta} <ArrowUpRight size={20} weight="light" aria-hidden="true" />
            </QuoteLink>
          </div>
        </div>
      </div>
      <div className="hero-controls">
        <div className="container hero-controls-inner">
          <div className="slide-indicators" role="group" aria-label="Escolher linha de baterias">
            {batteryLines.map((item, index) => (
              <button key={item.application} type="button" className={index === active ? "is-active" : ""}
                aria-label={`Mostrar ${item.label}`} aria-current={index === active ? "true" : undefined}
                onClick={() => setActive(index)}><span /></button>
            ))}
          </div>
          <div className="slide-actions">
            <button type="button" aria-label="Slide anterior" onClick={() => move(-1)}><ArrowLeft size={20} weight="light" aria-hidden="true" /></button>
            <button type="button" aria-label="Próximo slide" onClick={() => move(1)}><ArrowRight size={20} weight="light" aria-hidden="true" /></button>
            <button type="button" aria-label={autoPlay ? "Pausar carrossel" : "Reproduzir carrossel"} onClick={() => setAutoPlay(!autoPlay)}>
              {autoPlay ? <Pause size={18} weight="fill" aria-hidden="true" /> : <Play size={18} weight="fill" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
