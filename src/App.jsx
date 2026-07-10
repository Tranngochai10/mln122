import React from 'react';
import FloatingBackground from './components/FloatingBackground';
import Navbar from './components/Navbar';
import Chapter1Hero from './sections/Chapter1Hero';
import Chapter2Intro from './sections/Chapter2Intro';
import Chapter3Actors from './sections/Chapter3Actors';
import Chapter4Network from './sections/Chapter4Network';
import Chapter5CaseStudy from './sections/Chapter5CaseStudy';
import Chapter6GovRole from './sections/Chapter6GovRole';
import Chapter7Scenarios from './sections/Chapter7Scenarios';
import Chapter8Analytics from './sections/Chapter8Analytics';
import Chapter9Quiz from './sections/Chapter9Quiz';
import Chapter10Outro from './sections/Chapter10Outro';

export default function App() {
  return (
    <div className="relative min-h-screen text-slate-100 selection:bg-gold-500/30 selection:text-gold-200">
      {/* Immersive Floating particles background */}
      <FloatingBackground />

      {/* Floating navigation indicators */}
      <Navbar />

      {/* Main Story Flow */}
      <main className="relative z-10 pt-16">
        <Chapter1Hero />
        <Chapter2Intro />
        <Chapter3Actors />
        <Chapter4Network />
        <Chapter5CaseStudy />
        <Chapter6GovRole />
        <Chapter7Scenarios />
        <Chapter8Analytics />
        <Chapter9Quiz />
        <Chapter10Outro />
      </main>
    </div>
  );
}
