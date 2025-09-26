import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import './App.css';

// Import the main hero images from the original design
import heroImage from './assets/I4641-2376;2023-539.webp';
import aboutImage from './assets/I4641-2376;2023-665.webp';
import techImage from './assets/I4641-2376;3308-6952.webp';

gsap.registerPlugin(ScrollTrigger);

// Split Text Component (inspired by React Bits)
const SplitText = ({ children, className = "", delay = 50, duration = 0.8 }) => {
  const textRef = useRef(null);

  useGSAP(() => {
    if (textRef.current) {
      const text = textRef.current.textContent;
      const chars = text.split('');
      textRef.current.innerHTML = chars.map((char, i) => 
        `<span style="display: inline-block; opacity: 0; transform: translateY(40px);">${char === ' ' ? '&nbsp;' : char}</span>`
      ).join('');

      const spans = textRef.current.querySelectorAll('span');
      
      gsap.to(spans, {
        opacity: 1,
        y: 0,
        duration: duration,
        stagger: delay / 1000,
        ease: "power3.out",
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      });
    }
  }, [delay, duration]);

  return (
    <div ref={textRef} className={className}>
      {children}
    </div>
  );
};

// Gradient Text Component
const GradientText = ({ children, className = "" }) => {
  return (
    <span className={`bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent ${className}`}>
      {children}
    </span>
  );
};

// Animated Button Component
const AnimatedButton = ({ children, onClick, className = "" }) => {
  const buttonRef = useRef(null);

  useGSAP(() => {
    const button = buttonRef.current;
    if (button) {
      button.addEventListener('mouseenter', () => {
        gsap.to(button, { scale: 1.05, duration: 0.3, ease: "power2.out" });
      });
      
      button.addEventListener('mouseleave', () => {
        gsap.to(button, { scale: 1, duration: 0.3, ease: "power2.out" });
      });
    }
  });

  return (
    <button 
      ref={buttonRef}
      onClick={onClick}
      className={`px-8 py-4 bg-blue-600 text-white rounded-full font-medium transition-all duration-300 hover:bg-blue-700 hover:shadow-lg ${className}`}
    >
      {children}
    </button>
  );
};

// Scroll Reveal Component
const ScrollReveal = ({ children, className = "", delay = 0 }) => {
  const elementRef = useRef(null);

  useGSAP(() => {
    if (elementRef.current) {
      gsap.fromTo(elementRef.current, 
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          delay: delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: elementRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }
  }, [delay]);

  return (
    <div ref={elementRef} className={className}>
      {children}
    </div>
  );
};

// Feature Card Component
const FeatureCard = ({ title, description, color, delay = 0 }) => {
  return (
    <ScrollReveal delay={delay} className={`p-8 rounded-xl ${color} backdrop-blur-sm border border-white/10`}>
      <h3 className="text-2xl font-bold text-gray-800 mb-4">{title}</h3>
      <p className="text-gray-700 leading-relaxed">{description}</p>
    </ScrollReveal>
  );
};

function App() {
  const heroRef = useRef(null);

  useGSAP(() => {
    // Hero background animation
    gsap.to(heroRef.current, {
      backgroundPosition: "50% 60%",
      duration: 20,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
  });

  return (
    <div className="min-h-screen bg-[#f9f8f4] font-['Poppins']">
      {/* Navigation */}
      <nav className="w-full h-18 px-16 bg-[#f9f8f4] border-b border-gray-300 flex items-center justify-between">
        <div className="text-xl font-bold text-gray-800">Clinic of AI</div>
        <div className="flex items-center gap-8">
          <a href="#about" className="text-gray-700 hover:text-blue-600 transition-colors">About</a>
          <a href="#services" className="text-gray-700 hover:text-blue-600 transition-colors">Services</a>
          <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="px-16 py-28 bg-[#f9f8f4] flex items-center gap-24 min-h-screen"
      >
        <div className="flex-1 space-y-8">
          <SplitText className="text-6xl font-bold text-gray-800 leading-tight">
            Results that will make you wonder why you didn't find us sooner.
          </SplitText>
          
          <ScrollReveal delay={0.5}>
            <p className="text-lg text-gray-700 leading-relaxed max-w-2xl">
              The practical approach to AI for businesses. With our tried-and-true models, you can be confident that our solutions will work for your company. Don't waste time on experiments, get genuine results.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.8}>
            <div className="flex items-center gap-6">
              <AnimatedButton>
                Book a Call
              </AnimatedButton>
              <div className="text-sm text-gray-600 space-y-1">
                <div>✓ Talk to certified AI solution specialist</div>
                <div>✓ See the first results within seven days</div>
                <div>✓ Straight forward, and no surprises</div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.3} className="flex-1">
          <img 
            src={heroImage} 
            alt="AI Solutions" 
            className="w-full max-w-lg opacity-90 rounded-tl-lg rounded-tr-[300px] rounded-bl-lg rounded-br-[300px] shadow-2xl"
          />
        </ScrollReveal>
      </section>

      {/* Growth Model Section */}
      <section className="px-16 py-16 bg-[#f9f8f4] border-t border-b border-gray-300">
        <ScrollReveal>
          <h2 className="text-3xl font-bold text-center text-gray-800 max-w-4xl mx-auto">
            Our <GradientText>EASY-AI</GradientText> growth model has been the key for similar businesses to reach their goals
          </h2>
        </ScrollReveal>
      </section>

      {/* Features Section */}
      <section className="px-16 py-24 bg-[#f9f8f4]">
        <ScrollReveal>
          <h2 className="text-5xl font-bold text-center text-gray-800 mb-16">
            What has made our <GradientText>EASY-AI</GradientText> a success for so many businesses?
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <FeatureCard
            title="Be opportunistic"
            description="Let's prioritise the most urgent issues in monetary terms to cut costs and get quick gains first."
            color="bg-yellow-100/50"
            delay={0.1}
          />
          <FeatureCard
            title="Decrease risk exposure"
            description="Experience the power of Virtual Assistants at their best. Our bots can handle a wide range of tasks, providing timely information and precise responses."
            color="bg-green-100/50"
            delay={0.2}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <FeatureCard
            title="Immediate results"
            description="Making data and AI simple. Approaching it with models that are guaranteed to show the fast results you've been looking for."
            color="bg-purple-100/50"
            delay={0.3}
          />
          <FeatureCard
            title="Side-by-side partnerships"
            description="Never feel lost again in this fast-past environment. We guide you towards becoming a data-centric enterprise."
            color="bg-red-100/50"
            delay={0.4}
          />
        </div>
      </section>

      {/* About Philippe Section */}
      <section className="px-16 py-28 bg-[#f9f8f4] flex items-center gap-20">
        <ScrollReveal className="flex-1">
          <img 
            src={aboutImage} 
            alt="Philippe Kung - Forward Deployed AI Engineer" 
            className="w-full max-w-lg opacity-90 rounded-tl-lg rounded-tr-[1000px] rounded-bl-lg rounded-br-[1000px] shadow-2xl"
          />
        </ScrollReveal>

        <div className="flex-1 space-y-6">
          <ScrollReveal delay={0.2}>
            <div className="text-blue-600 font-semibold">Forward Deployed Engineer</div>
          </ScrollReveal>
          
          <SplitText className="text-5xl font-bold text-gray-800">
            Your Trusted Advisor in Data AI
          </SplitText>
          
          <ScrollReveal delay={0.5}>
            <p className="text-lg text-gray-700 leading-relaxed">
              The practical approach to AI for businesses. With our tried-and-true models, you can be confident that our solutions will work for your company. Don't waste time on experiments, get genuine results.
              <br /><br />
              We work with you to identify the most important areas to focus on, aligning projects closely with your business objectives to generate maximum value for your organization. We keep a close eye on the ever-changing environment and guide you every step of the way.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Tech Solutions Section */}
      <section className="px-16 py-28 bg-[#f9f8f4] flex items-center gap-20">
        <div className="flex-1 space-y-8">
          <ScrollReveal>
            <div className="text-blue-600 font-semibold">EASY-AI</div>
          </ScrollReveal>
          
          <SplitText className="text-5xl font-bold text-gray-800">
            Tech solutions, not technology
          </SplitText>
          
          <ScrollReveal delay={0.3}>
            <p className="text-lg text-gray-700 leading-relaxed">
              That's where EASY-AI (Easy AI Growth Model) comes in. It's designed for businesses that need easy-to-implement solutions to specific pain points. We focus on three industries each year and develop software that can be replicated quickly, affordably, and with fast results.
            </p>
          </ScrollReveal>
        </div>

        <ScrollReveal delay={0.2} className="flex-1">
          <img 
            src={techImage} 
            alt="AI Technology Solutions" 
            className="w-full max-w-lg opacity-90 rounded-tl-lg rounded-tr-[1000px] rounded-bl-lg rounded-br-[1000px] shadow-2xl"
          />
        </ScrollReveal>
      </section>

      {/* How It Works Section */}
      <section className="px-16 py-28 bg-[#f9f8f4]">
        <div className="max-w-4xl space-y-8 mb-16">
          <ScrollReveal>
            <div className="text-blue-600 font-semibold">How it works</div>
          </ScrollReveal>
          
          <SplitText className="text-5xl font-bold text-gray-800">
            Making it work for you
          </SplitText>
        </div>

        <div className="space-y-16">
          {/* Process Steps */}
          <ScrollReveal className="bg-white rounded-xl p-12 shadow-lg">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold text-gray-800 mb-6">1. The 15-minute checklist</h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  A comprehensive assessment to identify your most urgent AI implementation opportunities and potential quick wins.
                </p>
              </div>
              <div className="bg-gray-100 rounded-lg p-8 h-64 flex items-center justify-center">
                <div className="text-gray-500 text-center">
                  <div className="text-4xl mb-4">📋</div>
                  <div>Assessment Dashboard</div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2} className="bg-white rounded-xl p-12 shadow-lg">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <div className="bg-gray-100 rounded-lg p-8 h-64 flex items-center justify-center">
                  <div className="text-gray-500 text-center">
                    <div className="text-4xl mb-4">⚡</div>
                    <div>Implementation Process</div>
                  </div>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <h3 className="text-3xl font-bold text-gray-800 mb-6">2. The "aha" moment</h3>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Experience the breakthrough moment when AI transforms from concept to tangible business value in your organization.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-16 py-28 bg-gradient-to-r from-blue-600 to-purple-700 text-white text-center">
        <ScrollReveal>
          <h2 className="text-5xl font-bold mb-8">
            Call to action that excites the visitor to try your product
          </h2>
        </ScrollReveal>
        
        <ScrollReveal delay={0.3}>
          <p className="text-xl mb-12 max-w-3xl mx-auto opacity-90">
            Ready to transform your business with AI? Let's discuss how the Forward Deployed Engineer methodology can deliver results for your organization.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.5}>
          <AnimatedButton className="bg-white text-blue-600 hover:bg-gray-100">
            Book Your Discovery Call
          </AnimatedButton>
        </ScrollReveal>
      </section>

      {/* Footer */}
      <footer className="px-16 py-12 bg-gray-900 text-white">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Clinic of AI</h3>
            <p className="text-gray-400">Forward Deployed AI Engineering</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <div className="space-y-2 text-gray-400">
              <div>AI Strategy</div>
              <div>Implementation</div>
              <div>Training</div>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <div className="space-y-2 text-gray-400">
              <div>About</div>
              <div>Contact</div>
              <div>Blog</div>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="space-y-2 text-gray-400">
              <div>hello@clinicofai.com</div>
              <div>+1 (555) 123-4567</div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Clinic of AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
