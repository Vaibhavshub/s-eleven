class ExpertiseCarousel extends HTMLElement {
  connectedCallback() {
    this.render();
    this.setupCarousel();
  }

  render() {
    this.innerHTML = `
      <style>
        .expertise-section {
          padding: 0;
          color: black;
          
        }

        .section-header {
          text-align: center;
          margin-bottom: 50px;
          animation: slideDown 0.8s ease-out;
        }

        .section-header h2 {
          font-size: 42px;
          font-weight: 800;
          margin-bottom: 12px;
          letter-spacing: -1px;
        }

        .section-header p {
          font-size: 14px;
          color: #888;
          font-weight: 400;
          max-width: 600px;
          margin: 0 auto;
          line-height: 1.6;
        }

        .carousell-container {
  position: relative;
  max-width: 1600px;
  max-height: 460px;
  margin: 0 auto;
  margin-bottom:50px;
  overflow: hidden;
}


        .carousel-wrapper {
          overflow: hidden;
          border-radius: 12px;
          
        }

        .carousel-track {
          display: flex;
          gap: 24px;
          transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          will-change: transform;
        }

        .carousel-item {
          flex: 0 0 calc(33.333% - 16px);
          animation: slideUp 0.6s ease-out backwards;
        }

        .carousel-item:nth-child(1) { animation-delay: 0.1s; }
        .carousel-item:nth-child(2) { animation-delay: 0.2s; }
        .carousel-item:nth-child(3) { animation-delay: 0.3s; }
        .carousel-item:nth-child(4) { animation-delay: 0.4s; }
        .carousel-item:nth-child(5) { animation-delay: 0.5s; }
        .carousel-item:nth-child(6) { animation-delay: 0.6s; }

        .expertise-card {
          position: relative;
          height: 400px;
          border-radius: 16px;
          overflow: hidden;
          cursor: pointer;
          transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .expertise-card:hover {
          transform: scale(1.02);
        }

        .card-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }

        .expertise-card:hover .card-image {
          transform: scale(1.08);
        }

        .card-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.7) 100%);
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 30px;
          opacity: 0.8;
          transition: all 0.4s ease;
        }

        .expertise-card:hover .card-overlay {
          opacity: 1;
          background: linear-gradient(135deg, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0.85) 100%);
        }

        .card-title {
          font-size: 24px;
          font-weight: 700;
          margin-bottom: 12px;
          transition: transform 0.4s ease;
          letter-spacing: -0.5px;
        }

        .expertise-card:hover .card-title {
          transform: translateY(-10px);
        }

        .card-description {
          font-size: 13px;
          line-height: 1.6;
          color: rgba(255, 255, 255, 0.8);
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .expertise-card:hover .card-description {
          max-height: 100px;
        }

        .carousel-controls {
          display: flex;
          justify-content: space-evenly;
          
          
        }

        .carousel-btn {
          background: black;
          border: 1.5px solid rgba(255, 255, 255, 0.2);
          width: 44px;
          height: 44px;
          border-radius: 50%;
          color: #fff;
          font-size: 20px;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-top:13%;
          
          
        }
          .next-btn{
          margin-left:100px;
          }

        .carousel-btn:hover {
          background: white;
          color: black;
          border-color: rgba(255, 255, 255, 0.4);
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Tablet: 2 columns */
        @media (max-width: 1024px) {
          .carousel-item {
            flex: 0 0 calc(50% - 12px);
          }

          .expertise-section {
            padding: 0px 30px;
          }

          .section-header h2 {
            font-size: 36px;
          }

          .expertise-card {
            height: 320px;
          }

          .card-title {
            font-size: 20px;
          }
        }

        /* Mobile: 1 column, show 2 visible with peek */
        @media (max-width: 640px) {
          .carousel-item {
            flex: 0 0 calc(50% - 12px);
          }

          .carousel-track {
            gap: 16px;
          }

          .expertise-section {
            padding: 40px 20px;
          }

          .section-header {
            margin-bottom: 35px;
          }

          .section-header h2 {
            font-size: 28px;
            margin-bottom: 10px;
          }

          .section-header p {
            font-size: 13px;
            line-height: 1.5;
          }

          .expertise-card {
            height: 280px;
            border-radius: 12px;
          }

          .card-overlay {
            padding: 24px;
          }

          .card-title {
            font-size: 18px;
            margin-bottom: 8px;
          }

          .card-description {
            font-size: 12px;
            line-height: 1.5;
          }

          .carousel-controls {
            gap: 10px;
            margin-top: 24px;
          }

          .carousel-btn {
            width: 40px;
            height: 40px;
            font-size: 18px;
          }
        }

        @media (max-width: 480px) {
        .expertise-section {
          margin-bottom:-69px
        }

        .carousell-container {
  max-width: 900px;
  max-height:300px;
}
          .prev-btn{
            margin:117px 10px 3px -54px;
            }
          .next-btn{
          margin:117px 10px 10px 83px;
          }
          .carousel-item {
            flex: 0 0 calc(50% - 8px);
          }
          .carousel-track {
            gap: 12px;
          }
          .section-header h2 {
            font-size: 24px;
          }

          .expertise-card {
            height: 240px;
          }

          .card-overlay {
            padding: 20px;
          }

          .card-title {
            font-size: 16px;
            margin-bottom: 6px;
          }

          .card-description {
            font-size: 11px;
            max-height: 80px;
          }
        }
      </style>

      <section class="expertise-section">
        <div class="section-header">
          <h2>Our expertise</h2>
          <p>Delivering excellence across multiple domains of innovation and development</p>
        </div>

        <div class="carousell-container">
          <div class="carousel-wrapper">
            <div class="carousel-track">
              ${this.carouselItem("Performance Nutrition", "Optimizing athlete performance through scientifically formulated nutrition solutions", "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop")}
              ${this.carouselItem("Health & Nutrition", "Comprehensive wellness programs designed for optimal health outcomes", "https://images.unsplash.com/photo-1585070526059-41b8f099ac3d?w=600&h=400&fit=crop")}
              ${this.carouselItem("Innovation", "Cutting-edge research and development for next-generation solutions", "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&h=400&fit=crop")}
              ${this.carouselItem("Technology", "Advanced tech infrastructure for seamless digital transformation", "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop")}
              ${this.carouselItem("Sustainability", "Eco-friendly practices integrated across all operations", "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop")}
              ${this.carouselItem("Excellence", "Commitment to highest standards in every project", "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop")}
            </div>
          </div>

          <div class="carousel-controls">
            <button class="carousel-btn prev-btn" aria-label="Previous">‹</button>
            <button class="carousel-btn next-btn" aria-label="Next">›</button>
          </div>
        </div>
      </section>
    `;
  }

  carouselItem(title, description, imageUrl) {
    return `
      <div class="carousel-item">
        <div class="expertise-card">
          <img src="${imageUrl}" alt="${title}" class="card-image" loading="lazy">
          <div class="card-overlay">
            <h3 class="card-title">${title}</h3>
            <p class="card-description">${description}</p>
          </div>
        </div>
      </div>
    `;
  }

  setupCarousel() {
    const track = this.querySelector('.carousel-track');
    const prevBtn = this.querySelector('.prev-btn');
    const nextBtn = this.querySelector('.next-btn');
    const items = this.querySelectorAll('.carousel-item');
    const itemWidth = items[0].offsetWidth + 24;
    let currentTranslate = 0;

    const updateButtons = () => {
      prevBtn.classList.toggle('disabled', currentTranslate >= 0);
      nextBtn.classList.toggle('disabled', currentTranslate <= -(itemWidth * (items.length - 3)));
    };

    const slide = (direction) => {
      const maxTranslate = -(itemWidth * (items.length - 3));
      const step = itemWidth;

      if (direction === 'next') {
        currentTranslate = Math.max(currentTranslate - step, maxTranslate);
      } else {
        currentTranslate = Math.min(currentTranslate + step, 0);
      }

      track.style.transform = `translateX(${currentTranslate}px)`;
      updateButtons();
    };

    nextBtn.addEventListener('click', () => slide('next'));
    prevBtn.addEventListener('click', () => slide('prev'));

    // Responsive: adjust for tablet and mobile
    const handleResize = () => {
      currentTranslate = 0;
      track.style.transform = 'translateX(0)';
      updateButtons();
    };

    window.addEventListener('resize', handleResize);
    updateButtons();
  }
}

customElements.define('expertise-carousel', ExpertiseCarousel);