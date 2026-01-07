class TaleSection extends HTMLElement {
  connectedCallback() {
    this.render();
    this.setupCarousel();
  }

  render(){
    this.innerHTML =`
    <style>
    .container {
            max-width: 1600px;
            margin: 0 auto;
            padding: 20px;
        }

        .header {
            text-align: center;
            margin-bottom: 50px;
            padding: 30px 0;
        }

        .header h1 {
            font-size: 2.5rem;
            font-weight: 700;
            color: #333;
            animation: slideDown 0.8s ease-out;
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

        .content-wrapper {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 40px;
            align-items: center;
            margin-bottom: 60px;
        }

        .section {
            animation: fadeInUp 1s ease-out;
        }

        .section:nth-child(2) {
            animation-delay: 0.2s;
        }

        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .color-box {
            width: 70%;
            min-height:350px;
            border-radius: 20px;
            margin-left: 80px;
            background: linear-gradient(135deg, #dd3e40 0%, #dd3e40 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 1.1rem;
            font-weight: 500;
            text-align: center;
            padding: 30px;
            box-shadow: 0 8px 24px rgba(221, 62, 64, 0.2);
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .color-box:hover {
            transform: translateY(-5px);
            box-shadow: 0 12px 32px rgba(221, 62, 64, 0.3);
        }

        .section-content {
            background: #ffffff;
            padding: 30px;
            border-radius: 15px;
           
            
        }

        .section-title {
            display: flex;
            align-items: center;
            margin-bottom: 20px;
            font-size: 1.3rem;
            font-weight: 700;
            color: #333;
        }

        

        .section-text {
            color: #666;
            line-height: 1.8;
            font-size: 0.95rem;
            margin-bottom: 15px;
        }

        .section-text:last-child {
            margin-bottom: 0;
        }

        /* Goals & Vision Section */
        .goals-vision-wrapper {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 40px;
            align-items: stretch;
            margin-bottom: 60px;
        }

        .goals-section,
        .vision-section {
            background: #ffffff;
            padding: 40px;
            border-radius: 15px;
           
           
            animation: fadeInUp 1s ease-out;
        }

        .vision-section {
            animation-delay: 0.2s;
        }

        .goals-title,
        .vision-title {
            display: flex;
            align-items: center;
            margin-bottom: 25px;
            font-size: 1.4rem;
            font-weight: 700;
            color: #333;
        }

        

        .goals-intro {
            color: #666;
            line-height: 1.8;
            font-size: 0.95rem;
            margin-bottom: 25px;
        }

        .goals-list {
            list-style: none;
        }

        .goals-list li {
            display: flex;
            align-items: flex-start;
            margin-bottom: 18px;
            color: #666;
            line-height: 1.7;
            font-size: 0.95rem;
        }

        .goals-list li:last-child {
            margin-bottom: 0;
        }

        .goals-check {
            width: 20px;
            height: 20px;
            background: linear-gradient(135deg, #00c853 0%, #00b84d 100%);
            border-radius: 4px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: bold;
            font-size: 0.8rem;
            margin-right: 12px;
            flex-shrink: 0;
            margin-top: 2px;
        }

        .vision-text {
            color: #666;
            line-height: 1.9;
            font-size: 0.95rem;
            margin-bottom: 18px;
        }

        .vision-text:last-child {
            margin-bottom: 0;
        }

        /* Sections Below */
        .full-sections {
            display: flex;
            flex-direction: column;
            gap: 50px;
        }

        .full-section {
            background: #ffffff;
            padding: 50px;
            margin-bottom: 30px;
            border-radius: 15px;
           
            animation: fadeInUp 1s ease-out;
        }

        .full-section:nth-child(1) {
            animation-delay: 0.4s;
        }

        .full-section:nth-child(2) {
            animation-delay: 0.6s;
        }

        .full-section:nth-child(3) {
            animation-delay: 0.8s;
        }

        .full-section-title {
            display: flex;
            align-items: center;
            margin-bottom: 30px;
            margin-left: 60px;
            font-size: 1.6rem;
            font-weight: 700;
            color: #333;
        }

       

        .goals-credibility-wrapper {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 40px;
            align-items: flex-start;
        }

        .credibility-items {
            list-style: none;
            margin-left: 60px;
        }

        .credibility-items li {
            display: flex;
            align-items: center;
            margin-bottom: 30px;
            color: #333;
            font-size: 1rem;
            font-weight: 600;
        }

        .credibility-items li:last-child {
            margin-bottom: 0;
        }

        .credibility-dot {
            width: 12px;
            height: 12px;
            background: #dd3e40;
            border-radius: 50%;
            margin-right: 20px;
            flex-shrink: 0;
        }

        .credibility-purpose {
            color: #666;
            font-size: 0.95rem;
            margin-bottom: 30px;
            margin-left: 60px;
            line-height: 1.6;
        }

        .story-wrapper {
            display: grid;
            grid-template-columns: 1fr auto;
            gap: 40px;
            align-items: center;
        }

        .story-content {
            display: flex;
            flex-direction: column;
            gap: 20px;
        }

        .story-text {
            color: #666;
            line-height: 1.9;
            font-size: 0.95rem;
            width: 70%;
            margin-left:60px;
        }

        .story-image {
            width: 350px;
            height: 350px;
            border-radius: 50%;
            background: linear-gradient(135deg, #dd3e40 0%, #ff6b6b 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: 600;
            text-align: center;
            font-size: 0.9rem;
            box-shadow: 0 8px 24px rgba(221, 62, 64, 0.2);
            flex-shrink: 0;
            margin-right: 60px;
        }

        @media (max-width: 768px) {
            .header h1 {
                font-size: 2rem;
            }

            .content-wrapper,
            .goals-vision-wrapper {
                grid-template-columns: 1fr;
                gap: 30px;
            }

            .goals-credibility-wrapper {
                grid-template-columns: 1fr;
                gap: 30px;
            }

            .story-wrapper {
                grid-template-columns: 1fr;
                gap: 30px;
            }

            .story-image {
                width: 120px;
                height: 120px;
                margin: 0 auto;
            }

            .full-section {
                padding: 30px;
            }

            .section-title,
            .goals-title,
            .vision-title,
            .full-section-title {
                font-size: 1.2rem;
            }

            .section-text,
            .vision-text,
            .story-text {
                font-size: 0.9rem;
            }
        }

        @media (max-width: 480px) {
            .container {
                padding: 15px;
            }

            .header {
                margin-bottom: 30px;
                padding: 20px 0;
            }

            .header h1 {
                font-size: 1.5rem;
            }

            .content-wrapper,
            .goals-vision-wrapper {
                gap: 20px;
            }

            .full-section {
                padding: 20px;
                margin-bottom: 30px;
            }

            .color-box {
                min-height: 150px;
                padding: 20px;
            }

            .full-section-title {
                font-size: 3.2rem;
                margin: 2px 0 350px 68px;
            }
            .story-content{
                width: 38rem;
                margin-left:-10px;
                
            }
            .story-image {
                margin: -1100px 0px 0px 32px;
                height:310px;
                width:300px;
            }
           
        }
    </style>
    
    <section class="container">
        <div class="header">
            <h1>About Us</h1>
        </div>

        <!-- Company Description & Image Section -->
        <div class="content-wrapper">
            <div class="section">
                <div class="color-box">
                    S-ELEVEN IMAGES
                </div>
            </div>

            <div class="section">
                <div class="section-content">
                    <div class="section-title">
                        Company Description
                    </div>
                    <p class="section-text">
                        [Your Company Name] is a bunch of businesses — a tech, technology solutions provider, creative design agency, sustainable product brand, committed to delivering high-quality products and services that drive success for our clients. We combine innovation, expertise, and customer-centric values to solve real problems and create meaningful impact.
                    </p>
                    <p class="section-text">
                        At [Your Company Name], we believe in excellence, integrity, and collaboration. Our team brings together passionate professionals who are dedicated to helping businesses thrive in a dynamic and competitive world.
                    </p>
                </div>
            </div>
        </div>

            <!-- Our Story Section -->
            <div class="full-section">
                <div class="full-section-title">
                    Our Story
                </div>
                <div class="story-wrapper">
                    <div class="story-content">
                        <p class="story-text">
                            <strong>[Your Company Name] started in [year] with a simple idea:</strong> to do things better.
                        </p>
                        <p class="story-text">
                            Founded by [Founder's Name(s)], who saw a gap in the market for [specific need your company addresses], our journey began with humble but ambitious goals — to solve real challenges with real solutions.
                        </p>
                        <p class="story-text">
                            From our first project with [early milestone or client] to expanding our team and services, our story is one of growth, learning, and a relentless focus on customer satisfaction. With every step forward, we've stayed true to our core values: innovation, integrity, and impact.
                        </p>
                    </div>
                    <div class="story-image">
                        DIRECTOR<br>IMAGE
                    </div>
                </div>
            </div>

        <!-- Our Goals & Our Vision Section -->
        <div class="goals-vision-wrapper">
            <div class="goals-section">
                <div class="goals-title">
                  
                    Our Goals
                </div>
                <p class="goals-intro">
                    At [Your Company Name], we are driven by clear goals that guide everything we do.
                </p>
                <ul class="goals-list">
                    <li>
                        <div class="goals-check">✓</div>
                        <span><strong>Deliver exceptional quality</strong> in every product and service we offer</span>
                    </li>
                    <li>
                        <div class="goals-check">✓</div>
                        <span><strong>Build lasting relationships</strong> with clients based on trust and performance</span>
                    </li>
                    <li>
                        <div class="goals-check">✓</div>
                        <span><strong>Innovate continuously</strong> to stay at the forefront of industry trends</span>
                    </li>
                    <li>
                        <div class="goals-check">✓</div>
                        <span><strong>Empower our team</strong> to grow, learn, and lead with passion</span>
                    </li>
                    <li>
                        <div class="goals-check">✓</div>
                        <span><strong>Make a positive impact</strong> in our community and the world</span>
                    </li>
                </ul>
            </div>

            <div class="vision-section">
                <div class="vision-title">
                   
                    Our Vision
                </div>
                <p class="vision-text">
                    Our vision at [Your Company Name] is to transform the way [your industry] works, making solutions that are not only effective but also accessible and sustainable.
                </p>
                <p class="vision-text">
                    We aim to be recognized as a trusted leader in our field — admired for our creativity, reliability, and commitment to delivering exceptional value.
                </p>
            </div>
        </div>

        <!-- Additional Sections -->
        <div class="full-sections">
            <!-- Social Proof & Credibility Section -->
            <div class="full-section">
                <div class="full-section-title">
                    
                    Social Proof & Credibility
                </div>
                <p class="credibility-purpose">
                    <strong>Purpose:</strong> Show proof that others trust you.
                </p>
                <div class="goals-credibility-wrapper">
                    <ul class="credibility-items">
                        <li>
                            <div class="credibility-dot"></div>
                            Awards
                        </li>
                        <li>
                            <div class="credibility-dot"></div>
                            Testimonials
                        </li>
                        <li>
                            <div class="credibility-dot"></div>
                            Client logos
                        </li>
                        <li>
                            <div class="credibility-dot"></div>
                            Press mentions
                        </li>
                    </ul>
                    <div style="background: linear-gradient(135deg, #dd3e40 0%, #ff6b6b 100%); border-radius: 15px; padding: 40px; color: white; text-align: center; min-height: 350px; display: flex; align-items: center; justify-content: center;margin-top:-120px;">
                        <p style="font-weight: 600; font-size: 1.1rem;">
                            Very useful, especially for service-oriented businesses. 📊
                        </p>
                    </div>
                </div>
            </div>

            
        </div>
    </section>
    `;
  }
}

  customElements.define('tale-section', TaleSection);
