import { gsap } from 'gsap';

export function initPortfolio() {
    const section = document.querySelector('#portfolio');

    const projects = [
        { title: 'E-Commerce', cat: 'E-Commerce', image: 'https://mgabrcunayvbrbekuaxg.supabase.co/storage/v1/object/public/soda/zyntek-ecommerce.jfif' },
        { title: 'Protfolio', cat: 'Protfolio', image: 'https://mgabrcunayvbrbekuaxg.supabase.co/storage/v1/object/public/soda/Agenda%20chart%20infographic%20_%20Premium%20Vector.jfif' },
        { title: 'Custom Wesite', cat: 'Custom Wesite', image: 'https://mgabrcunayvbrbekuaxg.supabase.co/storage/v1/object/public/soda/Creative%20Landing%20Page%20for%20Car%20Painting%20&%20Repair_%20UI_UX%20Inspiration.jfif' },
        { title: 'Business Website', cat: 'Business Website', image: 'https://mgabrcunayvbrbekuaxg.supabase.co/storage/v1/object/public/soda/download.jfif' }
    ];

    const gridHtml = projects.map(p => `
    <div class="project-item">
      <div class="project-image">
        <img src="${p.image}" alt="${p.title}" loading="lazy">
        <div class="project-overlay">
          <div class="project-info">
            <span class="project-cat">${p.cat}</span>
            <h3 class="project-title">${p.title}</h3>
          </div>
        </div>
      </div>
    </div>
  `).join('');

    section.innerHTML = `
    <div class="container">
      <h2 class="section-title">Selected Works</h2>
      <div class="portfolio-grid">
        ${gridHtml}
      </div>
      <div class="text-center" style="margin-top: 4rem;">
        <a href="#contact" class="btn-secondary">Contact Us</a>
      </div>
    </div>
  `;

    // Styles
    const style = document.createElement('style');
    style.textContent = `
    .portfolio-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 2rem;
    }
    
    .project-item {
      position: relative;
      cursor: pointer;
      overflow: hidden;
      border-radius: 12px;
    }
    
    .project-image {
      position: relative;
      width: 100%;
      height: 400px; /* fixed height for grid alignment */
      overflow: hidden;
    }
    
    .project-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.7s cubic-bezier(0.2, 1, 0.3, 1);
    }
    
    .project-item:hover .project-image img {
      transform: scale(1.1);
    }
    
    .project-overlay {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(to top, rgba(0,0,0,0.8), transparent 60%);
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      padding: 2rem;
      opacity: 0;
      transition: opacity 0.4s ease;
    }
    
    .project-item:hover .project-overlay {
      opacity: 1;
    }
    
    .project-cat {
      font-size: 0.8rem;
      color: var(--color-accent);
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 0.5rem;
      display: block;
      transform: translateY(20px);
      transition: transform 0.4s ease;
    }
    
    .project-title {
      font-family: var(--font-display);
      font-size: 2rem;
      margin: 0;
      transform: translateY(20px);
      transition: transform 0.4s ease 0.1s;
    }
    
    .project-arrow {
      position: absolute;
      top: 2rem;
      right: 2rem;
      width: 50px;
      height: 50px;
      background: #fff;
      color: #000;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
      transform: translate(-20px, 20px) scale(0);
      transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) 0.2s;
    }
    
    .project-item:hover .project-cat,
    .project-item:hover .project-title {
      transform: translateY(0);
    }
    
    .project-item:hover .project-arrow {
      transform: translate(0, 0) scale(1);
    }
    
    .btn-secondary {
      display: inline-block;
      padding: 1rem 2rem;
      border: 1px solid rgba(255,255,255,0.2);
      border-radius: 100px;
      transition: all 0.3s ease;
    }
    
    .btn-secondary:hover {
      background: #fff;
      color: #000;
    }

    @media (max-width: 768px) {
      .portfolio-grid {
        grid-template-columns: 1fr;
      }
      .project-image {
        height: 300px;
      }
    }
  `;
    document.head.appendChild(style);

    // Animations
    gsap.from('.project-item', {
        scrollTrigger: {
            trigger: '#portfolio',
            start: 'top 80%',
        },
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2
    });
}
