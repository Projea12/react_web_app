import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-brand">
            <span className="brand-emoji">🧠</span>
            <span className="brand-text">MrSmart</span>
            <span className="ng-flag">🇳🇬</span>
          </div>
          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#testimonials">Reviews</a>
            <button className="cta-button">Download App</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Your AI Study Bestie is Here! 
              <span className="sparkle">✨</span>
            </h1>
            <p className="hero-subtitle">
              No cap, this AI tutor gets you! Personalized for Nigerian students, 
              it's giving main character energy to ace JAMB, WAEC, and NECO like a boss 💯
            </p>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">50k+</span>
                <span className="stat-text">Students Slaying</span>
              </div>
              <div className="stat">
                <span className="stat-number">95%</span>
                <span className="stat-text">Pass Rate</span>
              </div>
              <div className="stat">
                <span className="stat-number">24/7</span>
                <span className="stat-text">AI Support</span>
              </div>
            </div>
            <div className="hero-buttons">
              <button className="primary-btn">
                Start Learning for FREE 🚀
              </button>
              <button className="secondary-btn">
                Watch Demo 📺
              </button>
            </div>
          </div>
          <div className="hero-image">
            <div className="phone-mockup">
              <div className="phone-content">
                <div className="chat-bubble">
                  <p>Hey bestie! Ready to slay that Physics exam? 💪</p>
                </div>
                <div className="chat-bubble user">
                  <p>Yes! Help me with projectile motion 🚀</p>
                </div>
                <div className="chat-bubble">
                  <p>Bet! Let's break it down with some relatable examples... 📚✨</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <div className="container">
          <h2 className="section-title">Why We're Different? We Get You! 🎯</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🤖</div>
              <h3>AI That Actually Gets Nigerian Students</h3>
              <p>Uses Nigerian slang, references, and examples. No more "John bought 50 apples" - we're talking about buying gala and pure water! 😂</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Study Anywhere, Anytime</h3>
              <p>Whether you're in a danfo, at home, or between classes - your AI tutor is always ready to help you understand concepts.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Personalized Learning Path</h3>
              <p>AI adapts to YOUR learning style. Whether you're a visual learner or need things explained 5 times - we got you covered!</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Affordable & Accessible</h3>
              <p>Quality education shouldn't break the bank. Starting from just ₦500/month - less than your daily lunch money!</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏆</div>
              <h3>Exam Success Guaranteed</h3>
              <p>Specialized for JAMB, WAEC, NECO with past questions, predictions, and proven strategies from top performers.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">👥</div>
              <h3>Community Support</h3>
              <p>Join thousands of students in study groups, challenges, and peer-to-peer learning. You're never alone!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="testimonials">
        <div className="container">
          <h2 className="section-title">Real Students, Real Results 💯</h2>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"Bruhhh! This app is actually fire 🔥 I went from failing Physics to scoring 89 in JAMB. The AI explains everything in a way that just clicks!"</p>
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">👨‍🎓</div>
                <div>
                  <h4>Emeka O.</h4>
                  <span>University of Lagos (Medicine)</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"I was so scared of Chemistry but this AI tutor made it so easy to understand. Now I'm helping my friends too! Best investment ever 💚"</p>
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">👩‍🎓</div>
                <div>
                  <h4>Fatima A.</h4>
                  <span>Ahmadu Bello University (Engineering)</span>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-content">
                <p>"From 180 to 310 in JAMB! This app is not just smart, it's actually fun to use. Studying doesn't feel like punishment anymore 😂"</p>
              </div>
              <div className="testimonial-author">
                <div className="author-avatar">👨‍🎓</div>
                <div>
                  <h4>David I.</h4>
                  <span>Obafemi Awolowo University (Law)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Level Up Your Academic Game? 🎮</h2>
            <p>Join 50,000+ Nigerian students who chose to be different. Your future self will thank you! 🙏</p>
            <div className="cta-buttons">
              <button className="primary-btn large">
                Start Free Trial - 7 Days 🎉
              </button>
              <button className="secondary-btn large">
                See Pricing Plans 💳
              </button>
            </div>
            <div className="social-proof">
              <span>⭐⭐⭐⭐⭐ 4.9/5 rating from 10k+ reviews</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <span className="brand-emoji">🧠</span>
              <span className="brand-text">SmartTutor Nigeria</span>
            </div>
            <div className="footer-links">
              <a href="#about">About</a>
              <a href="#privacy">Privacy</a>
              <a href="#terms">Terms</a>
              <a href="#contact">Contact</a>
            </div>
            <div className="footer-social">
              <a href="#" aria-label="Instagram">📷</a>
              <a href="#" aria-label="Twitter">🐦</a>
              <a href="#" aria-label="WhatsApp">💬</a>
              <a href="#" aria-label="Telegram">✈️</a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 SmartTutor Nigeria. Made with 💚 for Nigerian students.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
