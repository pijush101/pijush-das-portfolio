import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft, Play, Pause, Sparkles, Code2, Database, ShieldAlert, Cpu } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

interface KeynoteIntroProps {
  onExplore: () => void;
  onExploreSimulations: () => void;
}

export default function KeynoteIntro({ onExplore, onExploreSimulations }: KeynoteIntroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const slides = [
    {
      id: "intro",
      tagline: "A REVOLUTIONARY ANNOUNCEMENT",
      title: "Today, we introduce a craftsman.",
      body: "Every once in a while, a developer comes along who changes the way we look at data and software. A builder who doesn't just write code, but molds digital products with deep precision.",
      highlight: "Introducing Pijush Das.",
      subText: "Data Analyst & Full-Stack Engineer • Kolkata, India",
      bgClass: "from-black via-zinc-950 to-black",
      icon: <Sparkles className="h-10 w-10 text-white" />,
    },
    {
      id: "acoustic",
      tagline: "ACOUSTIC ARTIFICIAL INTELLIGENCE",
      title: "Hearing the unseen details in voice.",
      body: "We built a custom Fractal Convolutional Neural Network. We fed it raw vocal signals, extracting MFCCs and Mel Spectrograms. The result? High-accuracy automated detection of human emotions.",
      highlight: "Fractal CNN + Librosa + TensorFlow",
      subText: "Perfect for next-generation telemedicine diagnostics and natural HCI.",
      bgClass: "from-zinc-950 via-zinc-900 to-zinc-950",
      icon: <Cpu className="h-10 w-10 text-zinc-300" />,
    },
    {
      id: "fraud",
      tagline: "LARGE-SCALE AUDITING",
      title: "Sifting fraud out of 100,000+ transactions.",
      body: "We didn't just query database columns. We systematically analyzed massive datasets using MySQL to isolate fraud anomalies. Segmenting geographic heat zones and marking transaction thresholds over $10,000.",
      highlight: "Uncovering the New York High-Risk Quadrant",
      subText: "Transforming raw records into immediate, high-security risk mitigation strategies.",
      bgClass: "from-black via-zinc-950 to-zinc-900",
      icon: <ShieldAlert className="h-10 w-10 text-white" />,
    },
    {
      id: "blinkit",
      tagline: "EXECUTIVE ANALYTICS",
      title: "Simplicity is the ultimate sophistication.",
      body: "We engineered an interactive Power BI dashboard tracking logistics, average order value, and supply times. No clutter. Just pure high-fidelity visual truth to make instant data-driven logistical actions.",
      highlight: "Demographics & Segment Drills in Power BI",
      subText: "Enabling local distribution chains to operate at maximum velocity.",
      bgClass: "from-zinc-950 via-zinc-900 to-black",
      icon: <Database className="h-10 w-10 text-zinc-300" />,
    },
    {
      id: "onemorething",
      tagline: "AND THERE IS...",
      title: "One more thing.",
      body: "We didn't just write down these specifications. We compiled them into real-time interactive simulation engines. You can test the Acoustic Classifier, the SQL Fraud Engine, and the Ames Price Estimator right here.",
      highlight: "Try the functional simulators yourself.",
      subText: "Designed for those who appreciate pure, high-performance functionality.",
      bgClass: "from-zinc-950 via-zinc-900 to-zinc-950",
      icon: <Code2 className="h-10 w-10 text-white" />,
      action: (
        <div className="mt-8 flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
          <button
            id="keynote-launch-sim"
            onClick={onExploreSimulations}
            className="group flex items-center space-x-2 rounded-full bg-white px-8 py-4 text-sm font-semibold text-black shadow-lg transition-transform hover:scale-105"
          >
            <Sparkles className="h-4 w-4 text-black transition-transform group-hover:rotate-12" />
            <span>Launch Live Simulators</span>
          </button>
          <button
            id="keynote-explore-specs"
            onClick={onExplore}
            className="flex items-center space-x-2 rounded-full border border-zinc-800 bg-zinc-900 px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-zinc-800"
          >
            <span>Explore Full Bento Specs</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )
    }
  ];

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        handleNext();
      }, 6000);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const slide = slides[currentSlide];

  return (
    <section className="relative flex min-h-[calc(100vh-3.5rem)] flex-col justify-between bg-black text-white overflow-hidden">
      
      {/* Background radial gradient accent */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
      
      {/* Content wrapper */}
      <div className="flex-1 flex flex-col justify-center px-6 py-12 md:px-12 lg:px-24">
        <div className="mx-auto max-w-4xl w-full text-center">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="flex flex-col items-center"
            >
              {/* Slide Icon */}
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-zinc-900/80 border border-zinc-800 shadow-xl">
                {slide.icon}
              </div>

              {/* Tagline */}
              <span className="font-mono text-xs font-semibold tracking-[0.25em] text-zinc-500 uppercase">
                {slide.tagline}
              </span>

              {/* Title */}
              <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
                {slide.title}
              </h1>

              {/* Body narrative */}
              <p className="mt-6 font-sans text-lg leading-relaxed text-zinc-300 md:text-xl">
                {slide.body}
              </p>

              {/* Highlight */}
              <p className="mt-4 font-display text-xl font-medium tracking-tight text-zinc-100 sm:text-2xl">
                “ <span className="text-white font-semibold">{slide.highlight}</span> ”
              </p>

              {/* Minor Subtext */}
              <p className="mt-3 font-mono text-xs text-zinc-500">
                {slide.subText}
              </p>

              {/* Specific Action (Slide 5) */}
              {slide.action && slide.action}

            </motion.div>
          </AnimatePresence>

        </div>
      </div>

      {/* Controller Controls */}
      <div className="border-t border-zinc-900 bg-black/95 py-6 px-6 md:px-12">
        <div className="mx-auto flex max-w-4xl items-center justify-between">
          
          {/* Progress dots */}
          <div className="flex space-x-2">
            {slides.map((_, idx) => (
              <button
                id={`keynote-slide-dot-${idx}`}
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentSlide === idx ? 'w-6 bg-white' : 'w-2 bg-zinc-800 hover:bg-zinc-600'
                }`}
                title={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          {/* Core presentation switches */}
          <div className="flex items-center space-x-4">
            <button
              id="keynote-prev-btn"
              onClick={handlePrev}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-800 bg-zinc-950 text-zinc-400 transition-colors hover:border-zinc-600 hover:text-white"
              title="Previous Slide"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              id="keynote-play-pause-btn"
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-800 bg-zinc-950 text-zinc-400 transition-colors hover:border-zinc-600 hover:text-white"
              title={isPlaying ? "Pause Slideshow" : "Play Slideshow"}
            >
              {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 ml-0.5" />}
            </button>

            <button
              id="keynote-next-btn"
              onClick={handleNext}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-zinc-800 bg-zinc-950 text-zinc-400 transition-colors hover:border-zinc-600 hover:text-white"
              title="Next Slide"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Quick skip */}
          <button
            id="keynote-skip-all"
            onClick={onExplore}
            className="font-mono text-xs font-medium text-zinc-500 hover:text-white transition-colors"
          >
            Skip Intro
          </button>

        </div>
      </div>

    </section>
  );
}
