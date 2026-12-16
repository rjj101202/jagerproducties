"use client";

import { useRef, useState, useSyncExternalStore } from "react";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const subscribeMotion = (cb: () => void) => {
  const mq = window.matchMedia(REDUCED_MOTION);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const readMotionOk = () => !window.matchMedia(REDUCED_MOTION).matches;
/** Server: alleen de poster, dus geen video. */
const serverMotionOk = () => false;

/**
 * Achtergrondvideo met poster-fallback.
 * - Server rendert alléén de poster (geen hydration-verschil in beeld).
 * - Video wordt pas na mount toegevoegd, en alleen als de bezoeker
 *   geen reduced motion heeft ingesteld.
 * - De video fadet pas in zodra hij daadwerkelijk speelt; tot die tijd
 *   blijft de poster zichtbaar (ook in omgevingen zonder autoplay).
 */
export default function HeroVideo({
  src,
  poster,
  className = "",
}: {
  src: string;
  poster: string;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const motionOk = useSyncExternalStore(
    subscribeMotion,
    readMotionOk,
    serverMotionOk
  );
  const [playing, setPlaying] = useState(false);

  return (
    <div aria-hidden className={`absolute inset-0 overflow-hidden ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={poster}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      {motionOk && (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          muted
          autoPlay
          loop
          playsInline
          preload="metadata"
          onPlaying={() => setPlaying(true)}
          onEnded={() => {
            // Fallback: sommige browsers negeren `loop` bij autoplay.
            const v = videoRef.current;
            if (v) {
              v.currentTime = 0;
              void v.play();
            }
          }}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
            playing ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
}
