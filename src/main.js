import './style.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initHero } from './components/hero.js';
import { initNavigation } from './components/navigation.js';
import { initAbout } from './components/about.js';
import { initServices } from './components/services.js';
import { initPortfolio } from './components/portfolio.js';
import { initWhyZyntek } from './components/why_zyntek.js';
import { initContact } from './components/contact.js';
import { initParticles } from './components/particles.js';
// Portfolio and Contact imports will be added when files are created

gsap.registerPlugin(ScrollTrigger);

document.querySelector('#app').innerHTML = `
  <header id="site-header"></header>
  <main>
    <section id="hero" class="hero-section"></section>
    <section id="about" class="section-padding"></section>
    <section id="services" class="section-padding"></section>
    <section id="portfolio" class="section-padding"></section>
    <section id="why-zyntek" class="section-padding"></section>
    <section id="contact" class="section-padding"></section>
  </main>
  <footer id="site-footer"></footer>
  <div id="canvas-container"></div>
`;

// Initialize components
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initHero();
  initAbout();
  initServices();
  initPortfolio();
  initWhyZyntek();
  initContact();
  initParticles();
});
