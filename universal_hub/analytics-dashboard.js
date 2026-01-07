class AnalyticsDashboard extends HTMLElement {
  connectedCallback() {
    this.render();
    this.setupInteractions();
    this.animateCounters();
  }

  render() {
    this.innerHTML = `
      <style>
        :host {
          display: grid;
          font-family: 'Segoe UI', Roboto, sans-serif;
        }

        * {
          margin: 0 ;
          padding: 0;
          box-sizing: border-box;
        }

        .dashboard-wrapper {
          position: relative;
          overflow: hidden;
        }

        .bg-element {
          position: absolute;
          border-radius: 50%;
          filter: blur(100px);
          opacity: 0.08;
          pointer-events: none;
        }

        .bg-1 {
          width: 400px;
          height: 400px;
          background: #ffffff;
          top: -100px;
          left: -100px;
          animation: float 20s infinite ease-in-out;
        }

        .bg-2 {
          width: 500px;
          height: 500px;
          background: #ffffff;
          bottom: -150px;
          right: -150px;
          animation: float 25s infinite ease-in-out reverse;
        }

        @keyframes float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(30px, -30px) scale(1.1); }
        }

        .dashboard {
          background: #fff;
          padding: 60px 40px;
          border-radius: 24px;
          color: black;
          position: relative;
          z-index: 10;
        }

        .header {
          text-align: center;
          margin-bottom: 60px;
          animation: slideDown 0.8s ease-out;
        }

        .header h1 {
          font-size: 48px;
          font-weight: 800;
          margin-bottom: 8px;
          letter-spacing: -1px;
        }

        .header p {
          font-size: 13px;
          letter-spacing: 2px;
          text-transform: uppercase;
          color: #888;
          font-weight: 400;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 30px;
          margin-bottom: 50px;
        }

        @media (max-width: 1024px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 24px;
          }
        }

        @media (max-width: 640px) {
          .stats-grid {
            grid-template-columns: 1fr;
            gap: 18px;
          }
        }

        .stat-card {
          position: relative;
          background: linear-gradient(135deg, rgba(16, 28, 199, 0.08) 50%, rgba(10, 5, 255, 0.02) 100%);
          border: 1px solid rgba(202, 60, 60, 0.1);
          border-radius: 20px;
          padding: 40px;
          text-align: center;
          backdrop-filter: blur(20px);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
          overflow: hidden;
          animation: slideUp 0.6s ease-out backwards;
        }

        .stat-card:nth-child(1) { animation-delay: 0.1s; }
        .stat-card:nth-child(2) { animation-delay: 0.2s; }
        .stat-card:nth-child(3) { animation-delay: 0.3s; }
        .stat-card:nth-child(4) { animation-delay: 0.4s; }

        .stat-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.08), transparent);
          transition: left 0.5s ease;
        }

        .stat-card:hover::before {
          left: 100%;
        }

        .stat-card:hover {
          border-color: rgba(255, 255, 255, 0.2);
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.04) 100%);
          transform: translateY(-12px);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1);
        }

        .stat-icon {
          font-size: 32px;
          margin-bottom: 15px;
          opacity: 0.7;
          transition: transform 0.4s ease;
        }

        .stat-card:hover .stat-icon {
          transform: scale(1.15);
        }

        .stat-label {
          font-size: 12px;
          letter-spacing: 1.5px;
          color: #aaa;
          text-transform: uppercase;
          margin-bottom: 20px;
          font-weight: 600;
          transition: color 0.4s ease;
        }

        .stat-card:hover .stat-label {
          color: #ccc;
        }

        .stat-value-wrapper {
          position: relative;
          z-index: 1;
        }

        .stat-value {
          font-size: 56px;
          font-weight: 800;
          display: inline-block;
          line-height: 1;
        }

        .stat-unit {
          font-size: 22px;
          color: #999;
          margin-left: 6px;
          font-weight: 600;
        }

        .stat-change {
          font-size: 12px;
          color: #666;
          margin-top: 12px;
          font-weight: 500;
          letter-spacing: 0.5px;
        }

        .footer {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 30px;
          margin-top: 60px;
          animation: slideUp 0.8s ease-out 0.3s backwards;
        }

        .footer-label {
          font-size: 13px;
          letter-spacing: 1px;
          text-transform: uppercase;
          color: #666;
          font-weight: 500;
        }

        .btn-primary {
          position: relative;
          background: rgba(255, 255, 255, 0.1);
          border: 1.5px solid rgba(255, 255, 255, 0.2);
          padding: 14px 48px;
          border-radius: 50px;
          font-size: 13px;
          font-weight: 700;
          color: #ffffff;
          cursor: pointer;
          letter-spacing: 1px;
          text-transform: uppercase;
          backdrop-filter: blur(10px);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          overflow: hidden;
          z-index: 1;
        }

        .btn-primary::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
          transition: left 0.6s ease;
        }

        .btn-primary:hover {
          border-color: rgba(255, 255, 255, 0.4);
          background: rgba(255, 255, 255, 0.15);
          transform: translateY(-5px);
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
        }

        .btn-primary:hover::before {
          left: 100%;
        }

        .btn-primary:active {
          transform: translateY(-2px);
        }

        .btn-text {
          display: flex;
          align-items: center;
          gap: 8px;
          position: relative;
          z-index: 1;
        }

        .arrow {
          font-size: 18px;
          transition: transform 0.3s ease;
          display: inline-block;
        }

        .btn-primary:hover .arrow {
          transform: translateX(4px);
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

        @media (max-width: 768px) {
          .dashboard {
            padding: 40px 20px;
          }

          .header {
            margin-bottom: 40px;
          }

          .header h1 {
            font-size: 32px;
          }

          .header p {
            font-size: 12px;
          }

          .stat-card {
            padding: 28px 24px;
          }

          .stat-icon {
            font-size: 28px;
          }

          .stat-value {
            font-size: 42px;
          }

          .stat-unit {
            font-size: 18px;
          }

          .stat-label {
            font-size: 11px;
            margin-bottom: 14px;
          }

          .stat-change {
            font-size: 11px;
          }
        }

        @media (max-width: 480px) {
          .dashboard {
            padding: 30px 16px;
            border-radius: 16px;
          }

          .header {
            margin-bottom: 32px;
          }

          .header h1 {
            font-size: 28px;
            margin-bottom: 6px;
          }

          .header p {
            font-size: 11px;
            letter-spacing: 1.5px;
          }

          .stat-card {
            padding: 24px 20px;
            border-radius: 16px;
          }

          .stat-icon {
            font-size: 26px;
            margin-bottom: 10px;
          }

          .stat-value {
            font-size: 36px;
          }

          .stat-unit {
            font-size: 16px;
            margin-left: 4px;
          }

          .stat-label {
            font-size: 10px;
            margin-bottom: 12px;
            letter-spacing: 1.2px;
          }

          .stat-change {
            font-size: 10px;
            margin-top: 8px;
          }

          .footer {
            gap: 20px;
            margin-top: 40px;
          }

          .footer-label {
            font-size: 12px;
            letter-spacing: 0.8px;
          }

          .btn-primary {
            padding: 12px 40px;
            font-size: 12px;
            border-radius: 40px;
          }

          .arrow {
            font-size: 16px;
          }

          .stats-grid {
            margin-bottom: 30px;
          }
        }
      </style>

      <div class="dashboard-wrapper">
        <div class="bg-element bg-1"></div>
        <div class="bg-element bg-2"></div>

        <div class="dashboard">
          <div class="header">
            <h1>Analytics Dashboard</h1>
            <p>Real-time Metrics</p>
          </div>

          <div class="stats-grid">
            ${this.card("🌍", "Global Interaction", "140.03", "k", "↑ 12.5% from last month")}
            ${this.card("💬", "Feedback", "3.8", "bn", "↑ 8.3% from last month")}
            ${this.card("📊", "Product Content", "551.3", "m", "↑ 23.7% from last month")}
            ${this.card("✨", "Return Rate", "88", "%", "↑ 5.2% from last month")}
          </div>

          <div class="footer">
            <div class="footer-label">Explore Investment Opportunities</div>
            <button class="btn-primary">
              <span class="btn-text">Investors <span class="arrow">›</span></span>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  card(icon, label, value, unit, change) {
    return `
      <div class="stat-card">
        <div class="stat-icon">${icon}</div>
        <div class="stat-label">${label}</div>
        <div class="stat-value-wrapper">
          <span class="stat-value" data-target="${value}">0</span><span class="stat-unit">${unit}</span>
        </div>
        <div class="stat-change">${change}</div>
      </div>
    `;
  }

  animateCounters() {
    const counters = this.querySelectorAll('[data-target]');
    const duration = 2500;

    counters.forEach((counter, idx) => {
      const target = parseFloat(counter.dataset.target);
      const startTime = performance.now();

      const update = (time) => {
        const elapsed = time - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = progress * (2 - progress);
        const current = target * eased;

        counter.textContent = current % 1 !== 0 ? current.toFixed(2) : Math.floor(current);

        if (progress < 1) requestAnimationFrame(update);
      };

      setTimeout(() => requestAnimationFrame(update), 500 + idx * 150);
    });
  }

  setupInteractions() {
    const button = this.querySelector('.btn-primary');
    if (button) {
      button.addEventListener('click', () => {
        console.log('Investors button clicked');
      });
    }
  }
}

customElements.define('analytics-dashboard', AnalyticsDashboard);