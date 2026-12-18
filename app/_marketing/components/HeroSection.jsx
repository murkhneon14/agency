"use client";

import { START_PROJECT_LINK } from "../contact.js";
import { useRef, useState } from "react";

const SHOWREEL_SRC = "/video/8bitbrains-showreel.mp4";
const SHOWREEL_POSTER = "/video/8bitbrains-showreel-poster.webp";

export default function HeroSection() {
  const showcaseRef = useRef(null);
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  function playShowreel() {
    setIsPressed(true);
    window.setTimeout(() => setIsPressed(false), 200);
    const video = videoRef.current;
    if (!video) return;
    setHasStarted(true);
    video.play().catch(() => {
      video.muted = true;
      setIsMuted(true);
      video.play().catch(() => {});
    });
  }

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused || video.ended) {
      playShowreel();
    } else {
      video.pause();
    }
  }

  function toggleMute() {
    const video = videoRef.current;
    const nextMuted = !isMuted;
    if (video) video.muted = nextMuted;
    setIsMuted(nextMuted);
  }

  async function toggleFullscreen() {
    const showcase = showcaseRef.current;
    if (!showcase) return;

    if (document.fullscreenElement) {
      await document.exitFullscreen().catch(() => {});
      return;
    }

    if (showcase.requestFullscreen) {
      await showcase.requestFullscreen().catch(() => {});
      return;
    }

    // iPhone Safari only allows fullscreen on the video itself.
    const video = videoRef.current;
    if (video && video.webkitEnterFullscreen) video.webkitEnterFullscreen();
  }

  return (
    <div className="hero-container">
      {" "}
      <p className="hero-tag">
        {"HELPED 20+ FOUNDERS BUILD "}
        <b>
          {"DIGITAL PRODUCTS"}
        </b>
      </p>
      {" "}
      <h1 className="hero-modern-title">
        {" The "}
        <span className="hero-logo-badge" title="8bitbrains">
          <img src="/logo1.png" alt="8bitbrains logo" />
        </span>
        {" studio "}
        <span className="muted-text">
          {"for brands"}
        </span>
        <br />
        {" "}
        <span className="muted-text">
          {"who simply"}
        </span>
        {" can't afford to"}
        <br />
        {" be average "}
      </h1>
      {" "}
      <div className="hero-buttons">
        {" "}
        <a href={START_PROJECT_LINK} target="_blank" rel="noreferrer" className="hero-pill-btn">
          {" "}
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{"flexShrink":"0"}}>
            <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path>
            <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path>
            <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path>
            <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path>
          </svg>
          {" "}
          <span>
            {"Start Project"}
          </span>
          {" "}
        </a>
        {" "}
        <a href="#pricing" className="hero-pill-btn">
          {" "}
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{"flexShrink":"0"}}>
            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
          </svg>
          {" "}
          <span>
            {"See Pricing"}
          </span>
          {" "}
        </a>
        {" "}
      </div>
      {" "}
      {" "}
      <div className="hero-showcase-card" ref={showcaseRef}>
        {" "}
        <div className={`hero-video-viewport hero-video-viewport--video${isPlaying ? " is-playing" : ""}`}>
          <video
            ref={videoRef}
            className="hero-showreel-video"
            src={SHOWREEL_SRC}
            poster={SHOWREEL_POSTER}
            preload="none"
            playsInline
            muted={isMuted}
            controls={false}
            aria-label="8bitbrains showreel"
            onClick={togglePlayback}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
          />
          {!isPlaying ? (
            <button type="button" className={`hero-play-button${isPressed ? " is-pressed" : ""}`} title={hasStarted ? "Resume Showreel" : "Play Showreel"} aria-label={hasStarted ? "Resume Showreel" : "Play Showreel"} onClick={playShowreel}>
              <svg width="22" height="24" viewBox="0 0 22 24" fill="#ffffff">
                <polygon points="3,1 20,12 3,23"></polygon>
              </svg>
            </button>
          ) : null}
        </div>
        <div className="hero-controls-bar">
          {" "}
          <div className="hero-controls-left">
            {" "}
            <button type="button" className="hero-ctrl-icon-btn" title={isPlaying ? "Pause" : "Play"} aria-label={isPlaying ? "Pause showreel" : "Play showreel"} onClick={togglePlayback}>
              {isPlaying ? (
                <svg width="13" height="13" viewBox="0 0 14 14" fill="#233F53">
                  <rect x="2" y="1" width="3.5" height="12" rx="1"></rect>
                  <rect x="8.5" y="1" width="3.5" height="12" rx="1"></rect>
                </svg>
              ) : (
                <svg width="13" height="13" viewBox="0 0 14 14" fill="#233F53">
                  <polygon points="2,1 12,7 2,13"></polygon>
                </svg>
              )}
            </button>
            {" "}
            <button type="button" className="hero-ctrl-pill" id="heroMuteToggle" aria-pressed={isMuted} onClick={toggleMute}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#233F53" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 5L6 9H2v6h4l5 4V5z"></path>
                {isMuted ? (
                  <>
                    <line x1="23" y1="9" x2="17" y2="15"></line>
                    <line x1="17" y1="9" x2="23" y2="15"></line>
                  </>
                ) : (
                  <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"></path>
                )}
              </svg>
              <span>
                {isMuted ? "Sound Off" : "Sound On"}
              </span>
            </button>
            {" "}
          </div>
          {" "}
          <div className="hero-controls-right">
            {" "}
            <button type="button" className="hero-ctrl-pill" id="heroFullscreenToggle" onClick={toggleFullscreen}>
              {" "}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#233F53" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                {" "}
                <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path>
                {" "}
              </svg>
              {" "}
              <span>
                {"Full Screen"}
              </span>
              {" "}
            </button>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </div>
  );
}
