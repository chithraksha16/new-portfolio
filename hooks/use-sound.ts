
"use client";

import { useCallback, useEffect, useRef } from "react";

export function useSound(url: string) {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const bufferRef = useRef<AudioBuffer | null>(null);

  useEffect(() => {
    let audioCtx: AudioContext | null = null;
    const controller = new AbortController();

    const AudioContextClass =
      window.AudioContext ||
      (
        window as Window & {
          webkitAudioContext?: typeof AudioContext;
        }
      ).webkitAudioContext;

    if (!AudioContextClass) {
      console.warn("Web Audio API is not supported.");
      return;
    }

    audioCtx = new AudioContextClass();
    audioCtxRef.current = audioCtx;

    const loadSound = async () => {
      try {
        const response = await fetch(url, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Failed to load sound: ${response.status}`);
        }

        const data = await response.arrayBuffer();
        const decoded = await audioCtx!.decodeAudioData(data);

        if (!controller.signal.aborted) {
          bufferRef.current = decoded;
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error(`Failed to load sound from ${url}:`, error);
        }
      }
    };

    loadSound();

    return () => {
      controller.abort();
      bufferRef.current = null;

      if (audioCtxRef.current === audioCtx) {
        audioCtxRef.current = null;
      }

      audioCtx?.close().catch(() => {});
    };
  }, [url]);

  const play = useCallback(async () => {
    const audioCtx = audioCtxRef.current;
    const buffer = bufferRef.current;

    if (!audioCtx || !buffer) return;

     try {
      if (audioCtx.state === "suspended") {
        await audioCtx.resume();
      }

      if (audioCtx.state !== "running") return;

      const source = audioCtx.createBufferSource();

      source.buffer = buffer;
      source.connect(audioCtx.destination);
      source.start(0);
    } catch (error) {
      if (error instanceof Error && error.name !== "AbortError") {
        console.error("Failed to play sound:", error);
      }
    }
  }, []);

  return play;
}
