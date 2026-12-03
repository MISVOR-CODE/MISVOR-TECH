"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

import { site } from "@/lib/site";

const WHATSAPP_NUMBER = site.whatsapp; // set it in lib/site.ts

const DRAG_THRESHOLD_PX = 6;
const BUTTON_SIZE_PX = 60;

export function WhatsAppButton() {
  const t = useTranslations("whatsapp");
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const dragState = useRef({
    dragging: false,
    moved: false,
    pointerId: 0,
    startX: 0,
    startY: 0,
    originX: 0,
    originY: 0
  });

  // Position is stored as distance from bottom-right so it stays put on resize. It starts in the
  // bottom right corner of the page, and the visitor can drag it elsewhere.
  const [position, setPosition] = useState({ right: 16, bottom: 16 });

  useEffect(() => {
    function clampToViewport(right: number, bottom: number) {
      const size = BUTTON_SIZE_PX;
      const maxRight = window.innerWidth - size - 8;
      const maxBottom = window.innerHeight - size - 8;
      return {
        right: Math.min(Math.max(right, 8), Math.max(maxRight, 8)),
        bottom: Math.min(Math.max(bottom, 8), Math.max(maxBottom, 8))
      };
    }

    function handlePointerMove(e: PointerEvent) {
      const state = dragState.current;
      if (!state.dragging) return;

      const dx = e.clientX - state.startX;
      const dy = e.clientY - state.startY;

      if (!state.moved && Math.hypot(dx, dy) > DRAG_THRESHOLD_PX) {
        state.moved = true;
      }
      if (!state.moved) return;

      const nextRight = state.originX - dx;
      const nextBottom = state.originY - dy;
      setPosition(clampToViewport(nextRight, nextBottom));
    }

    function handlePointerUp(e: PointerEvent) {
      const state = dragState.current;
      if (!state.dragging) return;
      state.dragging = false;
      buttonRef.current?.releasePointerCapture(state.pointerId);

      if (state.moved) {
        // Prevent the click that a pointerup would otherwise fire after a drag.
        e.preventDefault();
      }
    }

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, []);

  function handlePointerDown(e: React.PointerEvent<HTMLAnchorElement>) {
    dragState.current = {
      dragging: true,
      moved: false,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: position.right,
      originY: position.bottom
    };
    buttonRef.current?.setPointerCapture(e.pointerId);
  }

  function handleClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (dragState.current.moved) {
      e.preventDefault();
    }
  }

  return (
    <a
      ref={buttonRef}
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t("message"))}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t("ariaLabel")}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
      style={{
        right: `calc(${position.right}px + env(safe-area-inset-right, 0px))`,
        bottom: `calc(${position.bottom}px + env(safe-area-inset-bottom, 0px))`
      }}
      className="wa-btn fixed z-50 flex h-[60px] w-[60px] touch-none select-none items-center justify-center rounded-full drop-shadow-[0_10px_16px_rgba(0,0,0,0.65)] transition-transform hover:scale-105 active:scale-95"
    >
      {/* Two slow gold rings swell out from the badge every few seconds to catch the eye. */}
      <span className="wa-ring pointer-events-none absolute inset-0 rounded-full" aria-hidden />
      <span className="wa-ring wa-ring-2 pointer-events-none absolute inset-0 rounded-full" aria-hidden />
      {/* The gold and green badge carries its own rim, so the link needs no background or ring. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/icons/whatsapp-gold.webp"
        alt=""
        width={60}
        height={60}
        draggable={false}
        className="wa-logo pointer-events-none relative h-full w-full select-none"
      />
    </a>
  );
}
