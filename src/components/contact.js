import { gsap } from 'gsap';

export function initContact() {
    const section = document.querySelector('#contact');

    section.innerHTML = `
    <div class="contact-background"></div>
    <div class="container contact-container">
      <div class="contact-info">
        <h2 class="section-title">Let's Build <br>Something <span class="gradient-text">Great</span></h2>
        <p class="contact-desc">Ready to start your project? Contact us today for a free consultation.</p>
        
        <div class="contact-details">
          <div class="detail-item">
            <span class="detail-icon">✉️</span>
            <a href="mailto:zyntekstudio@gmail.com">zyntekstudio@gmail.com</a>
          </div>
          <div class="detail-item">
            <span class="detail-icon">☎️</span>
            <span>+91 8129747764</span>
          </div>
          <div class="detail-item">
            <span class="detail-icon">📍</span>
            <span>Kerala</span>
          </div>
          <div class="detail-item">
            <span class="detail-icon">📱</span>
            <span>@zyntekstudio</span>
          </div>
        </div>
        
      </div>
      
      <div class="contact-form-wrapper">
        <form class="contact-form">
          <div class="form-group">
            <label>Name</label>
            <input type="text" placeholder="John Doe">
          </div>
          <div class="form-group">
            <label>Email</label>
            <input type="email" placeholder="john@example.com">
          </div>
          <div class="form-group">
            <label>Message</label>
            <textarea rows="5" placeholder="Tell us about your project..."></textarea>
          </div>
          <button type="submit"  class="hero-cta submit-btn">Send Message</button>
        </form>
      </div>
    </div>
  `;

  const form = section.querySelector('.contact-form');

    form.addEventListener('submit', function (e) {
        e.preventDefault(); // prevent page reload

        const name = form.querySelector('input[type="text"]').value;
        const email = form.querySelector('input[type="email"]').value;
        const message = form.querySelector('textarea').value;

        const whatsappNumber = "+918129747764";

        const whatsappMessage = `Name: ${name}%0AEmail: ${email}%0AMessage: ${message}`;

        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

        window.open(whatsappUrl, "_blank");
    });

    const style = document.createElement('style');
    style.textContent = `
    #contact {
      position: relative;
      overflow: hidden;
      background: linear-gradient(to bottom, var(--color-bg), #0f172a); 
    }
  
    .contact-container {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      position: relative;
      z-index: 10;
    }
    
    .contact-background {
      position: absolute;
      top: 0;
      right: 0;
      width: 50%;
      height: 100%;
      background: radial-gradient(circle at center, rgba(59, 130, 246, 0.1) 0%, transparent 70%);
      pointer-events: none;
    }
    
    .contact-desc {
      font-size: 1.1rem;
      color: var(--color-text-dim);
      margin-bottom: 2rem;
      max-width: 400px;
    }
    
    .contact-details {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      margin-bottom: 3rem;
    }
    
    .detail-item {
      display: flex;
      align-items: center;
      gap: 1rem;
      font-size: 1.1rem;
    }
    
    .social-links {
      display: flex;
      gap: 1rem;
    }
    
    .social-link {
      width: 40px;
      height: 40px;
      border: 1px solid rgba(255,255,255,0.2);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.3s;
    }
    
    .social-link:hover {
      background: #fff;
      color: #000;
    }
    
    .contact-form-wrapper {
      background: rgba(255,255,255,0.02);
      padding: 2.5rem;
      border-radius: 20px;
      border: 1px solid rgba(255,255,255,0.05);
      backdrop-filter: blur(10px);
    }
    
    .form-group {
      margin-bottom: 1.5rem;
    }
    
    .form-group label {
      display: block;
      margin-bottom: 0.5rem;
      font-size: 0.9rem;
      color: var(--color-text-dim);
    }
    
    .form-group input,
    .form-group textarea {
      width: 100%;
      background: rgba(0,0,0,0.3);
      border: 1px solid rgba(255,255,255,0.1);
      padding: 1rem;
      border-radius: 8px;
      color: #fff;
      font-family: var(--font-main);
      transition: border-color 0.3s;
    }
    
    .form-group input:focus,
    .form-group textarea:focus {
      outline: none;
      border-color: var(--color-accent);
    }
    
    .submit-btn {
      width: 100%;
      border: none;
      cursor: pointer;
    }

    @media (max-width: 768px) {
      .contact-container {
        grid-template-columns: 1fr;
        gap: 2rem;
      }
    }
  `;
    document.head.appendChild(style);

    gsap.from('.contact-info', {
        scrollTrigger: {
            trigger: '#contact',
            start: 'top 70%',
        },
        x: -50,
        opacity: 0,
        duration: 1
    });

    gsap.from('.contact-form-wrapper', {
        scrollTrigger: {
            trigger: '#contact',
            start: 'top 70%',
        },
        x: 50,
        opacity: 0,
        duration: 1,
        delay: 0.2
    });
}
