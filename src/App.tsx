/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Phone, 
  Calendar, 
  Star, 
  ChevronRight, 
  MapPin, 
  Clock, 
  Mail, 
  ArrowRight,
  CheckCircle2,
  Award,
  Menu,
  X
} from 'lucide-react';

// --- Types ---
interface Condition {
  id: string;
  title: string;
  description: string;
}

interface Testimonial {
  id: number;
  name: string;
  outcome: string;
  text: string;
}

// --- Data ---
const CONDITIONS: Condition[] = [
  { id: 'back-pain', title: 'Back Pain', description: 'Targeted relief for chronic and acute lower back issues.' },
  { id: 'sciatica', title: 'Sciatica', description: 'Relieving nerve pressure and restoring mobility to your legs.' },
  { id: 'neck-pain', title: 'Neck Pain', description: 'Gentle adjustments to release tension and eliminate stiffness.' },
  { id: 'sports-injury', title: 'Sports Injury', description: 'Performance-focused recovery to get you back in the game.' },
];

const TESTIMONIALS: Testimonial[] = [
  { id: 1, name: 'Sarah', outcome: 'Pain-free after 3 years', text: "I'd tried everything. Dr. Julian was the first person who actually listened and fixed the root cause." },
  { id: 2, name: 'Michael', outcome: 'Back on the golf course', text: "The 'no cracking' approach was exactly what I needed. I felt safe and saw results immediately." },
  { id: 3, name: 'Elena', outcome: 'Migraines completely gone', text: "I haven't had a headache in six months. This clinic changed my life." },
  { id: 4, name: 'David', outcome: 'Recovered from surgery faster', text: "The post-op care here is world-class. My mobility is better than it was before the injury." },
  { id: 5, name: 'James', outcome: 'Better sleep and posture', text: "I didn't realize how much my desk job was hurting me until I started coming here." },
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-accent rounded-full flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-white rounded-full" />
          </div>
          <span className={`font-serif text-xl font-medium tracking-tight ${isScrolled ? 'text-brand-primary' : 'text-white'}`}>
            AlignWell
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#about" className={`text-sm font-medium hover:opacity-70 transition-opacity ${isScrolled ? 'text-brand-primary' : 'text-white'}`}>About</a>
          <a href="#conditions" className={`text-sm font-medium hover:opacity-70 transition-opacity ${isScrolled ? 'text-brand-primary' : 'text-white'}`}>Conditions</a>
          <a href="#testimonials" className={`text-sm font-medium hover:opacity-70 transition-opacity ${isScrolled ? 'text-brand-primary' : 'text-white'}`}>Results</a>
          <a 
            href="tel:+15551234567" 
            className={`flex items-center gap-2 px-5 py-2 rounded-full border transition-all ${
              isScrolled 
                ? 'border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white' 
                : 'border-white/30 text-white hover:bg-white hover:text-brand-primary'
            }`}
          >
            <Phone size={14} />
            <span className="text-sm font-medium">(555) 123-4567</span>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X className={isScrolled ? 'text-brand-primary' : 'text-white'} /> : <Menu className={isScrolled ? 'text-brand-primary' : 'text-white'} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl p-6 flex flex-col gap-4 md:hidden"
          >
            <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-serif">About</a>
            <a href="#conditions" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-serif">Conditions</a>
            <a href="#testimonials" onClick={() => setIsMobileMenuOpen(false)} className="text-lg font-serif">Results</a>
            <a href="tel:+15551234567" className="flex items-center gap-3 text-brand-accent font-medium">
              <Phone size={18} /> (555) 123-4567
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Hero Background - Ultra-clean, warm medical studio interior */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1519824145371-296894a0daa9?auto=format&fit=crop&q=80&w=2070" 
          alt="Modern and bright chiropractic studio" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-brand-secondary/20" /> {/* Warm tint */}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full text-center md:text-left">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <span className="inline-block text-brand-primary/40 uppercase tracking-[0.4em] text-[10px] font-bold mb-8">
            The Future of Spinal Health
          </span>
          <h1 className="text-7xl md:text-9xl lg:text-[10rem] text-brand-primary font-serif mb-10 leading-[0.85] tracking-tighter">
            Dr. Julian <br /> Vance
          </h1>
          <p className="text-xl md:text-3xl text-brand-primary/70 font-serif italic mb-14 tracking-wide leading-relaxed max-w-2xl">
            "No cracking. No twisting. Just results."
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-8">
            <button className="w-full sm:w-auto px-12 py-6 bg-brand-primary text-white rounded-full font-medium hover:bg-brand-accent transition-all duration-700 shadow-2xl flex items-center justify-center gap-4 group">
              Book Your First Visit
              <ArrowRight size={22} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <a 
              href="tel:+15551234567" 
              className="w-full sm:w-auto px-12 py-6 bg-white/60 backdrop-blur-xl border border-brand-primary/5 text-brand-primary rounded-full font-medium hover:bg-white/80 transition-all duration-700 flex items-center justify-center gap-4"
            >
              <Phone size={22} />
              (555) 123-4567
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        animate={{ y: [0, 12, 0] }}
        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
        className="absolute bottom-16 left-1/2 -translate-x-1/2"
      >
        <div className="w-[1px] h-20 bg-gradient-to-b from-brand-primary/20 to-transparent mx-auto" />
      </motion.div>
    </section>
  );
};

const SocialProof = () => {
  return (
    <div className="bg-white border-y border-black/5 py-4 overflow-hidden relative">
      <div className="flex whitespace-nowrap animate-scroll">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="flex items-center gap-12 px-6">
            <div className="flex items-center gap-4">
              <div className="flex gap-1">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={14} className="fill-brand-accent text-brand-accent" />
                ))}
              </div>
              <span className="text-sm font-medium tracking-tight">
                4.9/5 Rating from 450+ Google Reviews
              </span>
            </div>
            <div className="h-4 w-[1px] bg-black/10" />
            <p className="text-sm italic text-brand-primary/70">
              "The only place I trust with my spine. Truly life-changing care." — Sarah M.
            </p>
            <div className="h-4 w-[1px] bg-black/10" />
            <div className="flex items-center gap-2">
              <CheckCircle2 size={14} className="text-brand-accent" />
              <span className="text-sm font-medium">Certified Advanced Practitioner</span>
            </div>
            <div className="h-4 w-[1px] bg-black/10" />
          </div>
        ))}
      </div>
    </div>
  );
};

const OriginStory = () => {
  return (
    <section id="about" className="py-24 md:py-32 bg-brand-secondary relative overflow-hidden">
      <div className="absolute inset-0 jute-texture opacity-10" />
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-brand-accent text-sm font-semibold tracking-widest uppercase mb-6 block">The Philosophy</span>
          <h2 className="text-4xl md:text-6xl font-serif mb-12 leading-[1.1]">
            Your body was built to heal itself. We just provide the space.
          </h2>
          <div className="space-y-8 text-lg md:text-2xl text-brand-primary/70 font-serif italic leading-relaxed">
            <p>
              "After years in clinical settings that felt more like factories than sanctuaries, I knew something had to change. I wanted to build a studio that felt like a home, but functioned like a world-class clinic."
            </p>
            <p className="text-base md:text-lg not-italic font-sans font-light text-brand-primary/60 max-w-2xl mx-auto">
              Dr. Julian Vance founded AlignWell on the belief that the environment is just as important as the adjustment. Our space is designed to lower your cortisol the moment you walk through the door.
            </p>
          </div>
          <div className="mt-16 flex justify-center">
            <div className="w-24 h-[1px] bg-brand-accent/40" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const TheSpace = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl border border-black/5">
              <img 
                src="https://images.unsplash.com/photo-1596066190600-3af9aadaade1?auto=format&fit=crop&q=80&w=2070" 
                alt="The AlignWell Studio Interior with Jute Rug and Treatment Table" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-56 h-56 bg-brand-secondary rounded-[2.5rem] p-8 shadow-2xl hidden md:flex flex-col justify-center border border-black/5">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-accent mb-4">The Aesthetic</p>
              <p className="text-lg font-serif italic leading-snug">"Boho-Medical: Where healing feels like home."</p>
            </div>
          </motion.div>
          
          <div className="space-y-12">
            <div className="space-y-4">
              <span className="text-brand-accent text-sm font-semibold tracking-widest uppercase">The Environment</span>
              <h2 className="text-5xl md:text-6xl font-serif leading-[1.1]">Designed for deep restoration.</h2>
            </div>
            
            <div className="space-y-10">
              {[
                { title: 'Natural Textures', desc: 'Hand-woven jute rugs and rattan seating provide a grounding, organic foundation for your care.' },
                { title: 'Soft Natural Light', desc: 'Large windows filtered with linen blinds create a soft, diffused glow that calms the nervous system.' },
                { title: 'Modern Precision', desc: 'State-of-the-art black and white treatment tables offer clinical excellence in a warm, inviting setting.' }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="flex gap-8"
                >
                  <div className="w-14 h-14 rounded-2xl bg-brand-secondary flex items-center justify-center shrink-0 border border-black/5 shadow-sm">
                    <CheckCircle2 size={24} className="text-brand-accent" />
                  </div>
                  <div>
                    <h4 className="text-2xl font-serif mb-3">{item.title}</h4>
                    <p className="text-brand-primary/60 leading-relaxed text-lg font-light">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Conditions = () => {
  return (
    <section id="conditions" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-serif mb-4">What Hurts?</h2>
            <p className="text-lg text-brand-primary/60">We specialize in complex cases that haven't responded to traditional treatments.</p>
          </div>
          <button className="text-brand-accent font-medium flex items-center gap-2 hover:gap-3 transition-all group">
            View all conditions <ChevronRight size={18} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CONDITIONS.map((condition, idx) => (
            <motion.div
              key={condition.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="p-8 rounded-3xl bg-brand-secondary border border-black/5 h-full transition-all duration-500 hover:bg-brand-accent hover:text-white hover:-translate-y-2 hover:shadow-xl">
                <h3 className="text-2xl font-serif mb-4">{condition.title}</h3>
                <p className="text-sm opacity-70 leading-relaxed mb-8">
                  {condition.description}
                </p>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn More <ArrowRight size={14} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  return (
    <section id="testimonials" className="py-24 bg-brand-secondary overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Real Results</h2>
          <p className="text-brand-primary/60">Actual words from actual people we've helped.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="p-10 rounded-3xl bg-white shadow-sm border border-black/5 flex flex-col justify-between"
            >
              <div>
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} className="fill-brand-accent text-brand-accent" />
                  ))}
                </div>
                <p className="text-lg font-light italic leading-relaxed mb-8 text-brand-primary/90">
                  "{t.text}"
                </p>
              </div>
              <div>
                <p className="font-serif text-xl mb-1">{t.name}</p>
                <p className="text-xs font-bold uppercase tracking-widest text-brand-accent">
                  {t.outcome}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Booking = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif mb-8">Your path to relief starts here.</h2>
            
            <div className="space-y-12 mb-12">
              {[
                { step: '01', title: 'Pick a time', desc: 'Use our simple online calendar to find a slot that works for your schedule.' },
                { step: '02', title: 'Tell us what hurts', desc: 'Fill out a brief 2-minute form so we can prepare for your specific needs.' },
                { step: '03', title: 'Come in', desc: 'Visit our calm, modern clinic for your thorough initial assessment.' }
              ].map((item) => (
                <div key={item.step} className="flex gap-6">
                  <span className="text-4xl font-serif text-brand-accent/20">{item.step}</span>
                  <div>
                    <h3 className="text-xl font-serif mb-2">{item.title}</h3>
                    <p className="text-brand-primary/60 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-8 md:p-12 rounded-[2rem] shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Calendar size={120} />
            </div>
            <h3 className="text-2xl font-serif mb-6">Request Appointment</h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input type="text" placeholder="Full Name" className="w-full px-6 py-4 rounded-2xl bg-brand-secondary border-none focus:ring-2 focus:ring-brand-accent outline-none transition-all" />
                <input type="email" placeholder="Email Address" className="w-full px-6 py-4 rounded-2xl bg-brand-secondary border-none focus:ring-2 focus:ring-brand-accent outline-none transition-all" />
              </div>
              <input type="tel" placeholder="Phone Number" className="w-full px-6 py-4 rounded-2xl bg-brand-secondary border-none focus:ring-2 focus:ring-brand-accent outline-none transition-all" />
              <textarea placeholder="Tell us what hurts..." rows={4} className="w-full px-6 py-4 rounded-2xl bg-brand-secondary border-none focus:ring-2 focus:ring-brand-accent outline-none transition-all resize-none"></textarea>
              <button className="w-full py-5 bg-brand-primary text-white rounded-2xl font-medium hover:bg-brand-accent transition-all shadow-lg">
                Confirm Request
              </button>
              <p className="text-center text-xs text-brand-primary/40 mt-4">
                We'll call you within 2 business hours to confirm your time.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const WhyUs = () => {
  return (
    <section className="py-24 bg-brand-primary text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="md:col-span-2">
            <span className="text-brand-accent text-sm font-semibold tracking-widest uppercase mb-6 block">Why AlignWell</span>
            <h2 className="text-4xl md:text-6xl font-serif mb-10 leading-tight">
              Clinical excellence without the clinical coldness.
            </h2>
            <p className="text-xl text-white/70 font-light leading-relaxed max-w-2xl mb-12">
              We've spent years refining an approach that respects the body's natural mechanics. No forceful adjustments, no generic plans. Just precise, data-driven care in a space designed for your comfort.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/10 rounded-xl">
                  <Award className="text-brand-accent" />
                </div>
                <div>
                  <h4 className="font-serif text-lg mb-1">Board Certified</h4>
                  <p className="text-sm text-white/50">Advanced neurological chiropractic certification.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white/10 rounded-xl">
                  <CheckCircle2 className="text-brand-accent" />
                </div>
                <div>
                  <h4 className="font-serif text-lg mb-1">Evidence Based</h4>
                  <p className="text-sm text-white/50">Treatments backed by the latest spinal research.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-white/5 rounded-3xl p-8 flex flex-col justify-center border border-white/10">
            <div className="text-5xl font-serif text-brand-accent mb-4">15+</div>
            <p className="text-lg font-serif mb-8">Years of specialized experience in non-force techniques.</p>
            <div className="w-full h-[1px] bg-white/10 mb-8" />
            <div className="flex flex-wrap gap-4">
              <div className="px-4 py-2 bg-white/10 rounded-full text-xs font-bold tracking-widest uppercase">Top Rated 2024</div>
              <div className="px-4 py-2 bg-white/10 rounded-full text-xs font-bold tracking-widest uppercase">Patient Choice Award</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-secondary pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 bg-brand-accent rounded-full flex items-center justify-center">
                <div className="w-4 h-4 border-2 border-white rounded-full" />
              </div>
              <span className="font-serif text-2xl font-medium tracking-tight">
                AlignWell
              </span>
            </div>
            <p className="text-brand-primary/60 leading-relaxed mb-8">
              Redefining chiropractic care through precision, safety, and a commitment to lasting results.
            </p>
            <div className="flex gap-4">
              {/* Social icons could go here */}
            </div>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-6">Contact</h4>
            <ul className="space-y-4 text-brand-primary/60">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-brand-accent shrink-0 mt-1" />
                <span>123 Wellness Way, Suite 100<br />San Francisco, CA 94105</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-brand-accent shrink-0" />
                <a href="tel:+15551234567" className="hover:text-brand-accent transition-colors">(555) 123-4567</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-brand-accent shrink-0" />
                <a href="mailto:hello@alignwell.com" className="hover:text-brand-accent transition-colors">hello@alignwell.com</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-6">Hours</h4>
            <ul className="space-y-3 text-brand-primary/60">
              <li className="flex justify-between">
                <span>Mon — Thu</span>
                <span>8:00am - 6:00pm</span>
              </li>
              <li className="flex justify-between">
                <span>Friday</span>
                <span>8:00am - 2:00pm</span>
              </li>
              <li className="flex justify-between">
                <span>Sat — Sun</span>
                <span className="italic">Closed</span>
              </li>
            </ul>
            <div className="mt-8 p-4 bg-white rounded-2xl border border-black/5 flex items-center gap-3">
              <Clock size={18} className="text-brand-accent" />
              <span className="text-xs font-medium uppercase tracking-widest">Emergency calls 24/7</span>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-6">Newsletter</h4>
            <p className="text-sm text-brand-primary/60 mb-6">Monthly tips on posture, wellness, and pain management.</p>
            <form className="relative" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email" 
                className="w-full px-6 py-4 rounded-2xl bg-white border border-black/5 focus:ring-2 focus:ring-brand-accent outline-none transition-all"
              />
              <button className="absolute right-2 top-2 bottom-2 px-4 bg-brand-primary text-white rounded-xl hover:bg-brand-accent transition-all">
                <ArrowRight size={18} />
              </button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-black/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-brand-primary/40">
            © 2024 AlignWell Chiropractic. All rights reserved.
          </p>
          <div className="flex gap-8 text-xs text-brand-primary/40 uppercase tracking-widest font-bold">
            <a href="#" className="hover:text-brand-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-accent transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen selection:bg-brand-accent/20">
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <OriginStory />
        <TheSpace />
        <Conditions />
        <Testimonials />
        <Booking />
        <WhyUs />
      </main>
      <Footer />
    </div>
  );
}
