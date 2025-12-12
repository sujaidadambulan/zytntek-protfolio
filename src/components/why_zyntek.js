import { gsap } from 'gsap';

export function initWhyZyntek() {
    const section = document.querySelector('#why-zyntek');

    section.innerHTML = `
    <div class="container">
      <div class="why-content">
        <h2 class="section-title">Why Choose <br><span class="gradient-text">Zyntek?</span></h2>
        <div class="features-list">
          <div class="feature-item">
            <div class="feature-icon">🚀</div>
            <div>
              <h3>Lightning Fast</h3>
              <p>Optimized for speed and performance scores.</p>
            </div>
          </div>
          <div class="feature-item">
            <div class="feature-icon">💎</div>
            <div>
              <h3>Premium Quality</h3>
              <p>Pixel-perfect designs with attention to detail.</p>
            </div>
          </div>
          <div class="feature-item">
            <div class="feature-icon">🛡️</div>
            <div>
              <h3>Robust Security</h3>
              <p>Built with best practices to keep data safe.</p>
            </div>
          </div>
          <div class="feature-item">
            <div class="feature-icon">🤝</div>
            <div>
              <h3>24/7 Support</h3>
              <p>We are always here to help you succeed.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

    const style = document.createElement('style');
    style.textContent = `
    .why-content {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      align-items: center;
    }
    
    .features-list {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }
    
    .feature-item {
      display: flex;
      gap: 1.5rem;
      align-items: flex-start;
      padding: 1.5rem;
      background: rgba(255,255,255,0.02);
      border-radius: 12px;
      border: 1px solid rgba(255,255,255,0.05);
      transition: transform 0.3s ease, background 0.3s ease;
    }
    
    .feature-item:hover {
      transform: translateX(10px);
      background: rgba(255,255,255,0.05);
    }
    
    .feature-icon {
      font-size: 2rem;
      background: rgba(255,255,255,0.1);
      width: 60px;
      height: 60px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
    }
    
    .feature-item h3 {
      font-family: var(--font-display);
      font-size: 1.25rem;
      margin-bottom: 0.5rem;
    }
    
    .feature-item p {
      color: var(--color-text-dim);
      font-size: 0.9rem;
    }

    @media (max-width: 768px) {
      .why-content {
        grid-template-columns: 1fr;
      }
    }
  `;
    document.head.appendChild(style);

    gsap.from('.feature-item', {
        scrollTrigger: {
            trigger: '#why-zyntek',
            start: 'top 70%',
        },
        x: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15
    });
}
