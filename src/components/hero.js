import { gsap } from 'gsap';

export function initHero() {
    const heroSection = document.querySelector('#hero');

    // Video URL provided by user
    const videoUrl = 'https://mgabrcunayvbrbekuaxg.supabase.co/storage/v1/object/public/soda/Create_a_dynamic_202512112156.mp4';

    heroSection.innerHTML = `
    <div class="video-background">
      <video autoplay muted loop playsinline>
        <source src="${videoUrl}" type="video/mp4">
      </video>
      <div class="video-overlay"></div>
    </div>
    
    <div class="hero-content container">
      <p class="hero-subtitle">Websites • E-Commerce • Custom Web Solutions</p>
      <a href="#contact" class="hero-cta">Start Your Project →</a>
    </div>
    
    <div class="scroll-indicator">
      <span>Scroll</span>
      <div class="line"></div>
    </div>
  `;

    // Hero Styles
    const style = document.createElement('style');
    style.textContent = `
    .hero-section {
      height: 100vh;
      width: 100%;
      position: relative;
      display: flex;
      align-items: center;
      overflow: hidden;
    }
    
    .video-background {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      z-index: -1;
    }
    
    .video-background video {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    
    .video-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(5, 5, 5, 0.6); /* Darker overlay for text legibility */
      background: radial-gradient(circle at center, rgba(5,5,5,0.3) 0%, rgba(5,5,5,0.8) 100%);
    }
    
    .hero-content {
      position: relative;
      z-index: 10;
      color: #fff;
      text-align: center; /* Centered as per typical modern landing pages, or left aligned? Prompt said "floating text". Center is safe. */
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    
    .hero-title {
      font-family: var(--font-display);
      font-size: 5rem;
      font-weight: 700;
      line-height: 1.1;
      margin-bottom: 1.5rem;
      text-transform: uppercase;
      letter-spacing: -0.02em;
    }
    
    .hero-subtitle {
      font-size: 1.25rem;
      color: var(--color-text-dim);
      margin-bottom: 3rem;
      font-weight: 300;
      letter-spacing: 0.05em;
    }
    
    .hero-cta {
      display: inline-block;
      padding: 1rem 2.5rem;
      background: #fff;
      color: #000;
      font-weight: 600;
      border-radius: 100px;
      transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    }
    
    .hero-cta:hover {
      transform: scale(1.05);
    }

    .scroll-indicator {
      position: absolute;
      bottom: 40px;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 10px;
      color: var(--color-text-dim);
      font-size: 0.8rem;
      text-transform: uppercase;
      letter-spacing: 2px;
    }
    
    .scroll-indicator .line {
      width: 1px;
      height: 40px;
      background: rgba(255,255,255,0.3);
      position: relative;
      overflow: hidden;
    }
    
    .scroll-indicator .line::after {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: #fff;
      transform: translateY(-100%);
      animation: scrollDrop 2s infinite;
    }
    
    @keyframes scrollDrop {
      0% { transform: translateY(-100%); }
      50% { transform: translateY(0%); }
      100% { transform: translateY(100%); }
    }
    
    @media (max-width: 768px) {
      .hero-title {
        font-size: 3rem;
      }
    }
  `;
    document.head.appendChild(style);

    // Animations
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.from('.hero-title', {
        y: 50,
        opacity: 0,
        duration: 1.5,
        delay: 0.5
    })
        .from('.hero-subtitle', {
            y: 20,
            opacity: 0,
            duration: 1
        }, '-=1.2')
        .from('.hero-cta', {
            scale: 0.8,
            opacity: 0,
            duration: 0.8
        }, '-=0.8')
        .from('.scroll-indicator', {
            opacity: 0,
            duration: 1
        }, '-=0.5');
}
