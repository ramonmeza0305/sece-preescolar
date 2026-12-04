import React, { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { ArrowRight, LocateFixed, X } from 'lucide-react';
import { SUPERVISOR_AUTHOR } from './SupervisorGuidePanel';

export interface TourGuideStepConfig {
  id: string;
  targetSelector: string;
  stepBadge: string;
  title: string;
  description: string;
  actionLabel: string;
  onAction: () => void;
}

interface SpotlightTourOverlayProps {
  open: boolean;
  step: TourGuideStepConfig | null;
  onDismiss: () => void;
}

interface RectBox {
  top: number;
  left: number;
  width: number;
  height: number;
  right: number;
  bottom: number;
}

export const SpotlightTourOverlay: React.FC<SpotlightTourOverlayProps> = ({
  open,
  step,
  onDismiss,
}) => {
  const [targetRect, setTargetRect] = useState<RectBox | null>(null);
  const [viewport, setViewport] = useState<{ w: number; h: number }>({
    w: typeof window !== 'undefined' ? window.innerWidth : 1280,
    h: typeof window !== 'undefined' ? window.innerHeight : 800,
  });

  const measureTarget = useCallback(() => {
    if (!open || !step) {
      setTargetRect(null);
      return;
    }

    const el = document.querySelector(step.targetSelector) as HTMLElement | null;
    if (!el) {
      setTargetRect(null);
      return;
    }

    const r = el.getBoundingClientRect();
    const pad = 6;
    const top = Math.max(4, r.top - pad);
    const left = Math.max(4, r.left - pad);
    const right = Math.min(window.innerWidth - 4, r.right + pad);
    const bottom = Math.min(window.innerHeight - 4, r.bottom + pad);

    setTargetRect({
      top,
      left,
      width: Math.max(0, right - left),
      height: Math.max(0, bottom - top),
      right,
      bottom,
    });
    setViewport({ w: window.innerWidth, h: window.innerHeight });
  }, [open, step]);

  // Scroll target smoothly into view when step opens/changes
  useEffect(() => {
    if (!open || !step) return;
    const el = document.querySelector(step.targetSelector) as HTMLElement | null;
    if (!el) return;

    const r = el.getBoundingClientRect();
    const outOfView =
      r.top < 12 ||
      r.bottom > window.innerHeight - 12 ||
      r.left < 12 ||
      r.right > window.innerWidth - 12;

    if (outOfView) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({
        behavior: reduced ? 'auto' : 'smooth',
        block: 'center',
        inline: 'nearest',
      });
    }

    const timer = window.setTimeout(measureTarget, 120);
    return () => window.clearTimeout(timer);
  }, [open, step, measureTarget]);

  // Measure synchronously and watch resize/scroll/DOM shifts
  useLayoutEffect(() => {
    if (!open || !step) return;
    measureTarget();

    const onUpdate = () => measureTarget();
    window.addEventListener('resize', onUpdate);
    window.addEventListener('scroll', onUpdate, true);

    const el = document.querySelector(step.targetSelector) as HTMLElement | null;
    let observer: ResizeObserver | null = null;
    if (el && typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(onUpdate);
      observer.observe(el);
    }

    return () => {
      window.removeEventListener('resize', onUpdate);
      window.removeEventListener('scroll', onUpdate, true);
      observer?.disconnect();
    };
  }, [open, step, measureTarget]);

  // Escape key closes overlay
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onDismiss();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onDismiss]);

  if (!open || !step || !targetRect) return null;

  const bubbleWidth = Math.min(340, viewport.w - 32);
  const estimatedBubbleHeight = 205;
  const gap = 14;

  const spaceBelow = viewport.h - targetRect.bottom;
  const spaceAbove = targetRect.top;
  const placeBelow = spaceBelow >= estimatedBubbleHeight + gap || spaceBelow >= spaceAbove;

  const rawBubbleTop = placeBelow
    ? targetRect.bottom + gap
    : Math.max(12, targetRect.top - estimatedBubbleHeight - gap);

  const bubbleTop = Math.min(
    Math.max(12, rawBubbleTop),
    Math.max(12, viewport.h - estimatedBubbleHeight - 12)
  );

  const targetCenterX = targetRect.left + targetRect.width / 2;
  const bubbleLeft = Math.min(
    Math.max(16, targetCenterX - bubbleWidth / 2),
    Math.max(16, viewport.w - bubbleWidth - 16)
  );

  // Horizontal arrow offset inside the bubble so it points straight at the target center
  const arrowLeft = Math.min(
    Math.max(18, targetCenterX - bubbleLeft - 8),
    bubbleWidth - 34
  );

  return (
    <div
      className="no-print fixed inset-0 z-40 pointer-events-none"
      role="dialog"
      aria-modal="false"
      aria-label={`Guía visual: ${step.title}`}
    >
      {/* 4 Dark Scrim Quadrants leaving target cutout 100% clickable */}
      <button
        type="button"
        aria-label="Cerrar foco guía"
        onClick={onDismiss}
        className="pointer-events-auto fixed left-0 right-0 top-0 bg-slate-900/60 transition-opacity duration-200 cursor-default"
        style={{ height: `${targetRect.top}px` }}
      />
      <button
        type="button"
        aria-label="Cerrar foco guía"
        onClick={onDismiss}
        className="pointer-events-auto fixed left-0 right-0 bottom-0 bg-slate-900/60 transition-opacity duration-200 cursor-default"
        style={{ top: `${targetRect.bottom}px` }}
      />
      <button
        type="button"
        aria-label="Cerrar foco guía"
        onClick={onDismiss}
        className="pointer-events-auto fixed left-0 bg-slate-900/60 transition-opacity duration-200 cursor-default"
        style={{
          top: `${targetRect.top}px`,
          height: `${targetRect.height}px`,
          width: `${targetRect.left}px`,
        }}
      />
      <button
        type="button"
        aria-label="Cerrar foco guía"
        onClick={onDismiss}
        className="pointer-events-auto fixed right-0 bg-slate-900/60 transition-opacity duration-200 cursor-default"
        style={{
          top: `${targetRect.top}px`,
          height: `${targetRect.height}px`,
          left: `${targetRect.right}px`,
        }}
      />

      {/* Illuminated Focus Ring around target */}
      <div
        className="pointer-events-none fixed rounded-xl border-2 border-[#0D9488] ring-4 ring-[#0D9488]/35 shadow-lg transition-all duration-150"
        style={{
          top: `${targetRect.top}px`,
          left: `${targetRect.left}px`,
          width: `${targetRect.width}px`,
          height: `${targetRect.height}px`,
        }}
      />

      {/* Anchored Coachmark Bubble with Directional Arrow */}
      <div
        className="pointer-events-auto fixed z-50 bg-white border border-slate-200 rounded-xl shadow-2xl p-4 space-y-3"
        style={{
          top: `${bubbleTop}px`,
          left: `${bubbleLeft}px`,
          width: `${bubbleWidth}px`,
        }}
      >
        {/* Pointer triangle pointing straight to the target button */}
        <div
          aria-hidden="true"
          className={`w-3.5 h-3.5 bg-white border-slate-200 rotate-45 absolute ${
            placeBelow
              ? '-top-2 border-l border-t'
              : '-bottom-2 border-r border-b'
          }`}
          style={{ left: `${arrowLeft}px` }}
        />

        <div className="flex items-start justify-between gap-2">
          <div className="space-y-0.5 min-w-0">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#0D9488]">
              <LocateFixed className="w-3.5 h-3.5 shrink-0" />
              <span className="font-mono-tabular">{step.stepBadge}</span>
            </div>
            <div className="text-[11px] text-slate-500 truncate">{SUPERVISOR_AUTHOR}</div>
          </div>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Ocultar señalamiento"
            className="p-1 rounded-md text-slate-400 hover:text-[#0F172A] hover:bg-slate-100 transition-colors shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-1">
          <h3 className="font-display text-sm font-bold text-[#0F172A] leading-snug">
            {step.title}
          </h3>
          <p className="text-xs text-slate-600 leading-relaxed">{step.description}</p>
        </div>

        <div className="pt-1 flex items-center justify-between gap-3 border-t border-slate-100">
          <button
            type="button"
            onClick={onDismiss}
            className="text-xs font-medium text-slate-500 hover:text-[#0F172A] transition-colors whitespace-nowrap"
          >
            Ocultar foco
          </button>

          <button
            type="button"
            onClick={step.onAction}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0D9488] hover:bg-teal-700 rounded-lg transition-colors whitespace-nowrap"
          >
            <span>{step.actionLabel}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
