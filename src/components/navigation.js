import { gsap } from 'gsap';

export function initNavigation() {
    const header = document.querySelector('#site-header');

    header.innerHTML = `
    <nav class="nav-container container">
      <div class="logo">Zyntek</div>
      <div class="nav-links">
        <a href="#about" class="nav-link">About</a>
        <a href="#services" class="nav-link">Services</a>
        <a href="#portfolio" class="nav-link">Work</a>
        <a href="#contact" class="nav-link cta-link">Contact</a>
      </div>
      <div class="mobile-toggle">
        <span></span>
        <span></span>
      </div>
    </nav>
  `;

    // Basic styling injection for nav (or move to style.css)
    // For now, we rely on classes defined in style.css or add specific nav styles here?
    // I will add specific Nav styles to style.css later or inject them here if contained.
    // Let's add a style block for component-specific styles 

    const style = document.createElement('style');
    style.textContent = `
    #site-header {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      z-index: 1000;
      padding: 1.5rem 0;
      backdrop-filter: blur(10px);
      background: rgba(5, 5, 5, 0.5);
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
      transition: all 0.3s ease;
    }
    
    .nav-container {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .logo {
      font-family: var(--font-display);
      font-weight: 700;
      font-size: 1.5rem;
      letter-spacing: -0.02em;
      color: #fff;
      cursor: pointer;
    }
    
    .nav-links {
      display: flex;
      gap: 2rem;
      align-items: center;
    }
    
    .nav-link {
      font-size: 0.9rem;
      font-weight: 500;
      color: var(--color-text-dim);
      transition: color 0.3s ease;
    }
    
    .nav-link:hover {
      color: #fff;
    }
    
    .cta-link {
      padding: 0.5rem 1.2rem;
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 100px;
      color: #fff;
    }
    
    .cta-link:hover {
      background: #fff;
      color: #000;
      border-color: #fff;
    }
    
    .mobile-toggle {
      display: none;
      flex-direction: column;
      gap: 6px;
      cursor: pointer;
    }
    
    .mobile-toggle span {
      width: 24px;
      height: 2px;
      background: #fff;
    }

    @media (max-width: 768px) {
      .nav-links {
        display: none; /* simple toggle for now */
      }
      .mobile-toggle {
        display: flex;
      }
    }
  `;
    document.head.appendChild(style);

    // GSAP Entrance
    gsap.from('#site-header', {
        y: -100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.5
    });
}
