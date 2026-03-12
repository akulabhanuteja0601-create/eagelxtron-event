import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, 
  Cpu, 
  Calendar, 
  MapPin, 
  User, 
  ShieldCheck, 
  Menu, 
  X, 
  ChevronRight, 
  Plus, 
  Trash2, 
  Edit, 
  LogOut,
  CheckCircle2,
  Info,
  Share2,
  QrCode,
  Camera,
  Search,
  Zap,
  Music,
  Download
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Event, Registration, Coordinator } from './types';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Components ---

const LOGO_URL = "https://storage.googleapis.com/static.aistudio.google.com/content-attachments/75807963-3889-4074-9b2f-98f56108172c/EAGLEXTRON_Logo.jpg";

const FieryEagle = ({ className, showText = false }: { className?: string, showText?: boolean }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ 
      opacity: 1, 
      scale: 1,
      y: [0, -20, 0]
    }}
    transition={{
      y: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }}
    className={cn("relative flex flex-col items-center justify-center", className)}
  >
    <div className="relative">
      <div className="absolute inset-0 bg-red-600 blur-[80px] opacity-40 animate-pulse" />
      <div className="absolute inset-0 bg-orange-500 blur-[40px] opacity-30 animate-fire" />
      <img 
        src={LOGO_URL} 
        alt="Fiery Eagle" 
        className="relative z-10 w-full h-full object-contain animate-fire rounded-2xl drop-shadow-[0_0_30px_rgba(255,100,0,0.8)]"
        referrerPolicy="no-referrer"
      />
    </div>
    {showText && (
      <motion.div
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-6"
      >
        <span className="text-4xl md:text-8xl font-display font-bold tracking-tight text-fire uppercase leading-none">
          ELEGLEXTRON
        </span>
      </motion.div>
    )}
  </motion.div>
);

const Navbar = ({ settings }: { settings: Record<string, string> }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <nav className="sticky top-0 z-50 glass border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center space-x-3">
            <FieryEagle className="w-12 h-12" showText={false} />
            <div>
              <span className="text-2xl font-display font-bold tracking-tight text-white leading-none block">
                ELEGLE<span className="text-gold">XTRON</span>
              </span>
              <p className="text-[10px] uppercase tracking-[0.2em] text-gold font-bold mt-1">
                SBIT Khammam
              </p>
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <motion.div whileHover={{ y: -5 }}><Link to="/" className="nav-link">Home</Link></motion.div>
            <motion.div whileHover={{ y: -5 }}><Link to="/events" className="nav-link">Events</Link></motion.div>
            <motion.div whileHover={{ y: -5, scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link to="/register" className="btn-primary">Register Now</Link>
            </motion.div>
            {!isAdmin && (
              <motion.div whileHover={{ y: -5 }}>
                <Link to="/admin-login" className="text-slate-400 hover:text-slate-600">
                  <ShieldCheck className="w-5 h-5" />
                </Link>
              </motion.div>
            )}
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2">
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-200 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              <Link to="/" onClick={() => setIsOpen(false)} className="block py-2 text-slate-600">Home</Link>
              <Link to="/events" onClick={() => setIsOpen(false)} className="block py-2 text-slate-600">Events</Link>
              <Link to="/register" onClick={() => setIsOpen(false)} className="block py-2 text-indigo-600 font-bold">Register Now</Link>
              <Link to="/admin-login" onClick={() => setIsOpen(false)} className="block py-2 text-slate-400">Admin</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = ({ settings }: { settings: Record<string, string> }) => (
  <footer className="bg-slate-900 text-slate-400 py-16 mt-20 border-t border-gold/20">
    <div className="max-w-7xl mx-auto px-4 text-center">
      <div className="flex justify-center space-x-2 mb-8">
        <FieryEagle className="w-20 h-20" showText={false} />
      </div>
      <h3 className="text-white font-display font-bold text-3xl mb-2 tracking-tight">{settings.college_name || 'SBIT Khammam'}</h3>
      <p className="mb-2 font-bold text-gold text-lg tracking-tight">Department of Electronics and Communication Engineering</p>
      <p className="text-xs uppercase tracking-[0.5em] mb-8 font-bold text-gold/40">Wings of Innovation - Claws of Technology</p>
      <div className="h-px bg-gold/20 w-full max-w-lg mx-auto mb-8" />
      <p className="text-sm font-medium">© 2026 {settings.college_name || 'Swarna Bharathi Institute of Science and Technology'}. All rights reserved.</p>
    </div>
  </footer>
);

// --- Pages ---

const Home = ({ settings }: { settings: Record<string, string> }) => {
  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-20">
        <div className="absolute inset-0 z-0">
          <img 
            src={LOGO_URL} 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-6">
          <FieryEagle className="w-full max-w-xl mx-auto" />

          <motion.h1 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ 
              opacity: 1, 
              scale: 1,
              y: [0, -10, 0]
            }}
            transition={{ 
              delay: 0.1,
              y: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}
            className="text-6xl md:text-[8rem] font-display font-black tracking-tighter leading-none uppercase"
          >
            <span className="bg-gradient-to-t from-red-700 via-red-500 to-orange-400 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(220,38,38,0.8)] drop-shadow-[0_0_30px_rgba(249,115,22,0.4)]">
              ELEGLEXTRON 2026
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="py-4 px-4"
          >
            <p className="text-gold font-bold text-lg md:text-2xl tracking-[0.5em] uppercase opacity-90 drop-shadow-[0_0_10px_rgba(212,175,55,0.5)]">
              WINGS OF INNOVATION - CLAWS OF TECHNOLOGY
            </p>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed font-medium"
          >
            {settings.fest_description || 'The ultimate celebration of electronics and communication engineering brilliance.'}
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.div whileHover={{ y: -10, scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link to="/register" className="btn-primary text-lg px-10 py-4 border-2 border-gold-dark block">
                Register for Events
              </Link>
            </motion.div>
            <motion.div whileHover={{ y: -10, scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link to="/find-pass" className="px-10 py-4 rounded-xl font-bold text-gold hover:bg-gold/10 border-2 border-gold transition-all block">
                Get My Pass
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">
        {[
          { icon: Trophy, title: "Sports Events", desc: "Cricket, Badminton, Volleyball and more. Show your athletic prowess." },
          { icon: Cpu, title: "Technical Events", desc: "JAM, Paper Presentations, and Coding Challenges. Test your intellect." },
          { icon: Zap, title: "Traditional Day", desc: "Celebrate our culture with the grand Ramp Walk and traditional attire." }
        ].map((item, i) => (
          <motion.div 
            key={i}
            whileHover={{ y: -20, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="p-8 rounded-3xl bg-white border border-slate-100 shadow-sm space-y-4 cursor-pointer"
          >
            <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600">
              <item.icon className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">{item.title}</h3>
            <p className="text-slate-500 leading-relaxed">{item.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* College Info */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-slate-900 rounded-[3rem] overflow-hidden flex flex-col md:flex-row">
          <div className="flex-1 p-12 md:p-20 space-y-6">
            <h2 className="text-4xl font-bold text-white">About {settings.college_name || 'SBIT Khammam'}</h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              {settings.college_name || 'Swarna Bharathi Institute of Science and Technology (SBIT)'} is a premier educational institution in {settings.college_location || 'Khammam, Telangana'}. 
              Our ECE Department is committed to fostering innovation and excellence in the field of electronics and communication.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-6">
              <div>
                <p className="text-indigo-400 font-bold text-3xl">20+</p>
                <p className="text-slate-500 text-sm uppercase tracking-widest font-bold">Years of Excellence</p>
              </div>
              <div>
                <p className="text-indigo-400 font-bold text-3xl">5000+</p>
                <p className="text-slate-500 text-sm uppercase tracking-widest font-bold">Alumni</p>
              </div>
            </div>
          </div>
          <div className="flex-1 min-h-[400px]">
            <img 
              src="https://storage.googleapis.com/static.aistudio.google.com/content-attachments/75807963-3889-4074-9b2f-98f56108172c/SBIT_College.jpg" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Coordinators Section */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-4xl font-display font-bold text-white tracking-tight">Meet Our Coordinators</h2>
          <p className="text-slate-500 max-w-xl mx-auto">The dedicated team behind ELEGLEXTRON 2026.</p>
        </div>
        <CoordinatorsList />
      </section>

      {/* Share Section */}
      <section className="max-w-7xl mx-auto px-4 pb-20">
        <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 flex flex-col md:flex-row items-center gap-12 border border-gold/20 shadow-[0_0_50px_rgba(212,175,55,0.1)]">
          <div className="flex-1 space-y-6 text-center md:text-left">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-gold/10 text-gold rounded-full text-xs font-black uppercase tracking-widest border border-gold/20">
              <Share2 className="w-3 h-3" />
              <span>Spread the word</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tight">Share ELEGLEXTRON!</h2>
            <p className="text-slate-400 text-lg leading-relaxed font-medium">
              Invite your friends and classmates to join the ultimate ELEGLEXTRON Fest. 
              Scan the QR code below using <b>Google Lens</b> or any QR scanner to instantly open and share this website.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
              <motion.button 
                whileHover={{ y: -10, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  const sharedUrl = "https://eleglextron.com";
                  if (navigator.share) {
                    navigator.share({
                      title: 'ELEGLEXTRON 2026',
                      text: 'Join the ultimate ELEGLEXTRON Fest at SBIT Khammam!',
                      url: sharedUrl,
                    }).catch(() => {
                      navigator.clipboard.writeText(sharedUrl);
                      alert('Link copied to clipboard!');
                    });
                  } else {
                    navigator.clipboard.writeText(sharedUrl);
                    alert('Link copied to clipboard!');
                  }
                }}
                className="flex items-center px-8 py-4 bg-gold text-black rounded-xl font-bold hover:bg-gold-light transition-all shadow-lg shadow-gold/20 tracking-tight"
              >
                <Share2 className="w-5 h-5 mr-2" /> Share Website
              </motion.button>
            </div>
          </div>
          <motion.div 
            whileHover={{ y: -15, scale: 1.02 }}
            className="bg-black p-12 rounded-[3.5rem] shadow-2xl border-2 border-gold/30 flex flex-col items-center space-y-8 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-gold/10 to-transparent opacity-50" />
            <div className="relative p-8 bg-white rounded-[2.5rem] border-8 border-gold shadow-[0_0_50px_rgba(212,175,55,0.5)]">
              <QRCodeSVG 
                id="main-qr"
                value="https://eleglextron.com" 
                size={260}
                level="M"
                includeMargin={true}
                fgColor="#000000"
                bgColor="#FFFFFF"
              />
            </div>
            <div className="flex gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  const svg = document.getElementById('main-qr');
                  if (svg) {
                    const svgData = new XMLSerializer().serializeToString(svg);
                    const canvas = document.createElement("canvas");
                    const ctx = canvas.getContext("2d");
                    const img = new Image();
                    img.onload = () => {
                      canvas.width = img.width;
                      canvas.height = img.height;
                      ctx?.drawImage(img, 0, 0);
                      const pngFile = canvas.toDataURL("image/png");
                      const downloadLink = document.createElement("a");
                      downloadLink.download = "ELEGLEXTRON_QR.png";
                      downloadLink.href = pngFile;
                      downloadLink.click();
                    };
                    img.src = "data:image/svg+xml;base64," + btoa(svgData);
                  }
                }}
                className="flex items-center px-4 py-2 bg-gold/20 text-gold rounded-lg text-xs font-bold hover:bg-gold/30 transition-all border border-gold/30"
              >
                <Download className="w-4 h-4 mr-2" /> Save QR
              </motion.button>
            </div>
            <div className="text-center relative z-10 space-y-2">
              <div className="flex items-center justify-center space-x-2 text-gold">
                <Camera className="w-5 h-5 animate-pulse" />
                <p className="text-xl font-display font-black uppercase tracking-tight">Scan with Google Lens</p>
              </div>
              <p className="text-xs text-red-primary font-black tracking-[0.4em] uppercase">ELEGLEXTRON 2026 • SHARE & JOIN</p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

const CoordinatorsList = () => {
  const [coordinators, setCoordinators] = useState<Coordinator[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/coordinators')
      .then(res => res.json())
      .then(data => {
        setCoordinators(data);
        setLoading(false);
      });
  }, []);

  if (loading) return null;
  if (coordinators.length === 0) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {coordinators.map(coord => (
        <motion.div 
          key={coord.id}
          whileHover={{ y: -10 }}
          className="bg-slate-900 p-6 rounded-3xl border border-gold/10 shadow-sm text-center space-y-3"
        >
          <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto text-gold">
            {coord.type === 'Faculty' ? <ShieldCheck className="w-8 h-8" /> : <User className="w-8 h-8" />}
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">{coord.name}</h3>
            <p className="text-xs text-gold/60 font-bold uppercase tracking-widest">{coord.type} Coordinator</p>
          </div>
          <div className="pt-2 border-t border-gold/5">
            <p className="text-sm text-slate-400 font-medium">{coord.designation}</p>
            <p className="text-xs text-slate-500">{coord.department}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

const EventsList = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/events')
      .then(res => res.json())
      .then(data => {
        setEvents(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-20 space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-display font-bold tracking-tight text-white">Event Schedule</h1>
        <p className="text-slate-500 max-w-xl mx-auto">Browse through our exciting lineup of sports, technical, and special events.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {events.map((event) => (
          <motion.div 
            key={event.id}
            layoutId={`event-${event.id}`}
            className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col"
          >
            <div className={cn(
              "p-6 text-black font-bold uppercase tracking-widest",
              event.type === 'sport' ? "bg-gold" : 
              event.type === 'technical' ? "bg-red-primary" :
              event.type === 'non-technical' ? "bg-emerald-500" :
              event.type === 'special' ? "bg-purple-500" : 
              event.type === 'traditional' ? "bg-orange-500" : "bg-pink-500"
            )}>
              <div className="flex justify-between items-start mb-4">
                <span className="px-3 py-1 bg-black/20 rounded-full text-[10px] font-bold">
                  {event.type}
                </span>
                {event.type === 'sport' && <Trophy className="w-6 h-6" />}
                {event.type === 'technical' && <Cpu className="w-6 h-6" />}
                {event.type === 'non-technical' && <Search className="w-6 h-6" />}
                {event.type === 'special' && <Zap className="w-6 h-6" />}
                {event.type === 'cultural' && <Music className="w-6 h-6" />}
                {event.type === 'traditional' && <Zap className="w-6 h-6" />}
              </div>
              <h3 className="text-2xl font-display font-bold tracking-tight">{event.name}</h3>
            </div>
            <div className="p-8 space-y-6 flex-1 bg-slate-900 border-t border-gold/10">
              <p className="text-slate-400 line-clamp-3">{event.description}</p>
              
              <div className="space-y-3 pt-4 border-t border-gold/10">
                <div className="flex items-center text-slate-300 text-sm">
                  <Calendar className="w-4 h-4 mr-3 text-gold" />
                  {event.date} at {event.time}
                </div>
                <div className="flex items-center text-slate-300 text-sm">
                  <MapPin className="w-4 h-4 mr-3 text-gold" />
                  {event.venue}
                </div>
              </div>

              <div className="pt-4">
                <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Rules</h4>
                <p className="text-sm text-slate-500 italic">{event.rules}</p>
              </div>

              <Link 
                to={`/register?event=${event.id}`}
                className="block w-full text-center py-3 bg-gold text-black rounded-xl font-black hover:bg-gold-light transition-all mt-auto uppercase tracking-widest text-sm"
              >
                Register
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const RegistrationForm = ({ settings }: { settings: Record<string, string> }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialEventId = queryParams.get('event');

  const [events, setEvents] = useState<Event[]>([]);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    student_name: '',
    college_id: '',
    contact_number: '',
    branch: 'ECE',
    year: '1st Year',
    event_id: initialEventId || '',
    category: '',
    metadata: {} as Record<string, string>
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const customFields = settings.registration_custom_fields 
    ? settings.registration_custom_fields.split(',').map(f => f.trim()).filter(f => f)
    : [];

  useEffect(() => {
    fetch('/api/events')
      .then(res => res.json())
      .then(data => {
        setEvents(data);
        if (initialEventId) {
          const event = data.find((e: Event) => e.id.toString() === initialEventId);
          if (event) {
            setFormData(prev => ({ ...prev, category: event.type }));
            setStep(3); // Skip to details if event pre-selected
          }
        }
      });
  }, [initialEventId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!formData.college_id) {
      setError('College ID is required.');
      setLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (data.success) {
        navigate('/success', { state: { registration: data.registration } });
      } else {
        setError(data.error || 'Registration failed');
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const filteredEvents = events.filter(e => e.type === formData.category);

  return (
    <div className="max-w-2xl mx-auto px-4 py-20">
      <div className="glass p-8 md:p-12 rounded-[2.5rem] space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-display font-bold text-white tracking-tight">Event Registration</h1>
          <p className="text-slate-400">
            {step === 1 && "Select the type of event you want to join."}
            {step === 2 && `Choose your preferred ${formData.category} event.`}
            {step === 3 && "Provide your student details to complete registration."}
          </p>
        </div>

        {/* Progress Bar */}
        <div className="flex justify-center items-center space-x-3">
          {[1, 2, 3].map(i => (
            <div 
              key={i} 
              className={cn(
                "h-1 rounded-full transition-all duration-500",
                step >= i ? "w-12 bg-gold shadow-[0_0_10px_rgba(212,175,55,0.4)]" : "w-8 bg-slate-800"
              )}
            />
          ))}
        </div>

        {error && (
          <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium flex items-center">
            <Info className="w-4 h-4 mr-2" />
            {error}
          </div>
        )}

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <button 
                onClick={() => { setFormData({...formData, category: 'sport'}); setStep(2); }}
                className="p-6 rounded-3xl border-2 border-gold/10 hover:border-gold hover:bg-gold/5 transition-all text-center space-y-3 group bg-slate-900"
              >
                <div className="w-10 h-10 bg-gold/10 rounded-2xl flex items-center justify-center mx-auto text-gold group-hover:scale-110 transition-transform">
                  <Trophy className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">Sports</h3>
                <p className="text-xs text-slate-400">Cricket, Volleyball, etc.</p>
              </button>
              <button 
                onClick={() => { setFormData({...formData, category: 'technical'}); setStep(2); }}
                className="p-6 rounded-3xl border-2 border-gold/10 hover:border-red-primary hover:bg-red-primary/5 transition-all text-center space-y-3 group bg-slate-900"
              >
                <div className="w-10 h-10 bg-red-primary/10 rounded-2xl flex items-center justify-center mx-auto text-red-primary group-hover:scale-110 transition-transform">
                  <Cpu className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">Technical</h3>
                <p className="text-xs text-slate-400">JAM, Quiz, Expo, etc.</p>
              </button>
              <button 
                onClick={() => { setFormData({...formData, category: 'non-technical'}); setStep(2); }}
                className="p-6 rounded-3xl border-2 border-gold/10 hover:border-emerald-500 hover:bg-emerald-500/5 transition-all text-center space-y-3 group bg-slate-900"
              >
                <div className="w-10 h-10 bg-emerald-500/10 rounded-2xl flex items-center justify-center mx-auto text-emerald-500 group-hover:scale-110 transition-transform">
                  <Search className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">Non-Technical</h3>
                <p className="text-xs text-slate-400">Treasure Hunt, Photography, etc.</p>
              </button>
              <button 
                onClick={() => { setFormData({...formData, category: 'special'}); setStep(2); }}
                className="p-6 rounded-3xl border-2 border-gold/10 hover:border-purple-500 hover:bg-purple-500/5 transition-all text-center space-y-3 group bg-slate-900"
              >
                <div className="w-10 h-10 bg-purple-500/10 rounded-2xl flex items-center justify-center mx-auto text-purple-500 group-hover:scale-110 transition-transform">
                  <Zap className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">Special Events</h3>
                <p className="text-xs text-slate-400">Robo Football, Dronospace, etc.</p>
              </button>
              <button 
                onClick={() => { setFormData({...formData, category: 'cultural'}); setStep(2); }}
                className="p-6 rounded-3xl border-2 border-gold/10 hover:border-pink-500 hover:bg-pink-500/5 transition-all text-center space-y-3 group bg-slate-900"
              >
                <div className="w-10 h-10 bg-pink-500/10 rounded-2xl flex items-center justify-center mx-auto text-pink-500 group-hover:scale-110 transition-transform">
                  <Music className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">Cultural</h3>
                <p className="text-xs text-slate-400">Dance, Music, etc.</p>
              </button>
              <button 
                onClick={() => { setFormData({...formData, category: 'traditional'}); setStep(2); }}
                className="p-6 rounded-3xl border-2 border-gold/10 hover:border-orange-500 hover:bg-orange-500/5 transition-all text-center space-y-3 group bg-slate-900"
              >
                <div className="w-10 h-10 bg-orange-500/10 rounded-2xl flex items-center justify-center mx-auto text-orange-500 group-hover:scale-110 transition-transform">
                  <Zap className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">Traditional Day</h3>
                <p className="text-xs text-slate-400">Ramp Walk, etc.</p>
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 gap-3">
                {filteredEvents.map(event => (
                  <button 
                    key={event.id}
                    onClick={() => { setFormData({...formData, event_id: event.id.toString()}); setStep(3); }}
                    className="flex items-center justify-between p-6 rounded-2xl border border-gold/10 hover:border-gold hover:bg-gold/5 transition-all group bg-slate-900"
                  >
                    <div className="text-left">
                      <h4 className="font-bold text-white">{event.name}</h4>
                      <p className="text-sm text-slate-400">{event.venue} • {event.date}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gold/30 group-hover:text-gold group-hover:translate-x-1 transition-all" />
                  </button>
                ))}
                {filteredEvents.length === 0 && (
                  <div className="text-center py-12 text-slate-400">
                    No events found in this category.
                  </div>
                )}
              </div>
              <button 
                onClick={() => setStep(1)}
                className="text-sm font-bold text-slate-400 hover:text-slate-600"
              >
                ← Back to Categories
              </button>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div 
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gold/70 ml-1">Full Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Enter your full name"
                    className="input-field"
                    value={formData.student_name}
                    onChange={e => setFormData({...formData, student_name: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gold/70 ml-1">College Hall Ticket No</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Enter your hall ticket number"
                    className="input-field"
                    value={formData.college_id}
                    onChange={e => setFormData({...formData, college_id: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gold/70 ml-1">Contact Number</label>
                  <input 
                    required
                    type="tel" 
                    placeholder="Enter your 10-digit contact number"
                    className="input-field"
                    value={formData.contact_number}
                    onChange={e => setFormData({...formData, contact_number: e.target.value})}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gold/70 ml-1">Branch</label>
                    <select 
                      className="input-field appearance-none"
                      value={formData.branch}
                      onChange={e => setFormData({...formData, branch: e.target.value})}
                    >
                      <option>ECE</option>
                      <option>CSE</option>
                      <option>EEE</option>
                      <option>MECH</option>
                      <option>CIVIL</option>
                      <option>MBA</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gold/70 ml-1">Year</label>
                    <select 
                      className="input-field appearance-none"
                      value={formData.year}
                      onChange={e => setFormData({...formData, year: e.target.value})}
                    >
                      <option>1st Year</option>
                      <option>2nd Year</option>
                      <option>3rd Year</option>
                      <option>4th Year</option>
                    </select>
                  </div>
                </div>

                {(formData.category === 'technical' || formData.category === 'special' || formData.category === 'traditional') && (
                  <>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gold/70 ml-1">Team Members (Names)</label>
                      <textarea 
                        placeholder="Enter names of team members separated by commas"
                        className="input-field min-h-[80px]"
                        value={formData.metadata.team_members || ''}
                        onChange={e => setFormData({
                          ...formData, 
                          metadata: { ...formData.metadata, team_members: e.target.value }
                        })}
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gold/70 ml-1">Team Members Hall Ticket Numbers</label>
                      <textarea 
                        placeholder="Enter hall ticket numbers separated by commas"
                        className="input-field min-h-[80px]"
                        value={formData.metadata.team_hall_tickets || ''}
                        onChange={e => setFormData({
                          ...formData, 
                          metadata: { ...formData.metadata, team_hall_tickets: e.target.value }
                        })}
                      />
                    </div>
                  </>
                )}

                {customFields.map(field => (
                  <div key={field} className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-1">{field}</label>
                    <input 
                      required
                      type="text" 
                      placeholder={`Enter ${field}`}
                      className="input-field"
                      value={formData.metadata[field] || ''}
                      onChange={e => setFormData({
                        ...formData, 
                        metadata: { ...formData.metadata, [field]: e.target.value }
                      })}
                    />
                  </div>
                ))}

                <div className="flex items-center justify-between pt-4">
                  <button 
                    type="button"
                    onClick={() => setStep(2)}
                    className="text-sm font-bold text-slate-400 hover:text-slate-600"
                  >
                    ← Back to Events
                  </button>
                  <button 
                    disabled={loading}
                    type="submit" 
                    className="btn-primary px-8 py-4 disabled:opacity-50"
                  >
                    {loading ? 'Registering...' : 'Complete Registration'}
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const FindRegistration = () => {
  const [collegeId, setCollegeId] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const urlId = queryParams.get('id');

  useEffect(() => {
    if (urlId) {
      setCollegeId(urlId);
      handleFindById(urlId);
    }
  }, [urlId]);

  const handleFindById = async (id: string) => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`/api/find-registration/${encodeURIComponent(id)}`);
      const data = await res.json();
      if (data.success) {
        navigate('/success', { state: { registration: data.registration } });
      } else {
        setError(data.error || 'No registration found.');
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleFind = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!collegeId) return;
    handleFindById(collegeId);
  };

  return (
    <div className="max-w-md mx-auto px-4 py-20">
      <div className="glass p-8 rounded-[2.5rem] space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-display font-bold text-white tracking-tight">Find My Pass</h1>
          <p className="text-slate-400">Enter your College Hall Ticket No to retrieve your participation pass.</p>
        </div>

        {error && (
          <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium flex items-center">
            <Info className="w-4 h-4 mr-2" />
            {error}
          </div>
        )}

        <form onSubmit={handleFind} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-gold/70 ml-1">College Hall Ticket No</label>
            <input 
              required
              type="text" 
              placeholder="Enter your registered hall ticket number"
              className="input-field"
              value={collegeId}
              onChange={e => setCollegeId(e.target.value)}
            />
          </div>

          <button 
            disabled={loading}
            type="submit" 
            className="btn-primary w-full py-4 disabled:opacity-50"
          >
            {loading ? 'Searching...' : 'Find My Registration'}
          </button>
        </form>
      </div>
    </div>
  );
};

const SuccessPage = () => {
  const location = useLocation();
  const [reg, setReg] = useState<any>(location.state?.registration);
  const [loading, setLoading] = useState(!reg);
  const queryParams = new URLSearchParams(location.search);
  const urlId = queryParams.get('id');

  useEffect(() => {
    if (!reg && urlId) {
      fetch(`/api/find-registration/${encodeURIComponent(urlId)}`)
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            setReg(data.registration);
          }
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [urlId, reg]);

  if (loading) return <div className="min-h-screen flex items-center justify-center text-gold font-bold">Loading Pass Details...</div>;
  if (!reg) return <div className="min-h-screen flex items-center justify-center text-slate-400">No registration data found.</div>;

  return (
    <div className="max-w-2xl mx-auto px-4 py-20">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-[3rem] shadow-2xl border border-slate-100 overflow-hidden"
      >
        <div className="bg-black p-8 text-center text-white border-b-4 border-gold relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <img src={LOGO_URL} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div className="relative z-10">
            <FieryEagle className="w-24 h-24 mx-auto mb-4" showText={false} />
            <h1 className="text-4xl font-display font-bold text-gold tracking-tight">Participation Pass</h1>
            <p className="text-red-primary font-bold text-xl tracking-tight uppercase">ELEGLEXTRON 2026</p>
            <p className="text-[10px] text-gold/50 tracking-[0.5em] uppercase mt-3 font-bold">Wings of Innovation - Claws of Technology</p>
          </div>
        </div>

        <div className="p-8 md:p-12 space-y-8 bg-slate-900">
          <div className="text-center space-y-2">
            <p className="text-gold font-medium">Registration Successful!</p>
            <h2 className="text-2xl font-bold text-white">Welcome, {reg.student_name}</h2>
          </div>

          <div className="relative border-2 border-dashed border-gold/30 rounded-3xl p-8 bg-black">
            {/* Decorative circles for ticket look */}
            <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-slate-900 rounded-full border-r-2 border-dashed border-gold/30" />
            <div className="absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-slate-900 rounded-full border-l-2 border-dashed border-gold/30" />
            
            <div className="flex flex-col items-center justify-center space-y-4 pb-8 border-b border-gold/20">
              <span className="text-[10px] font-bold text-gold/40 uppercase tracking-[0.3em]">Participation Code</span>
              <span className="text-6xl font-display font-bold text-gold tracking-tight">{reg.unique_reg_id}</span>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-8">
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-gold/50 uppercase tracking-widest">Event Name</p>
                <p className="font-bold text-white text-lg">{reg.event.name}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-gold/50 uppercase tracking-widest">Student Coordinator</p>
                <p className="font-bold text-white">{reg.event.student_coordinator || 'TBA'}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-gold/50 uppercase tracking-widest">Faculty Coordinator</p>
                <p className="font-bold text-white">{reg.event.faculty_coordinator || 'TBA'}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-gold/50 uppercase tracking-widest">College Hall Ticket No</p>
                <p className="font-bold text-white">{reg.college_id}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-gold/50 uppercase tracking-widest">Venue</p>
                <p className="font-bold text-white">{reg.event.venue}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-gold/50 uppercase tracking-widest">Date & Time</p>
                <p className="font-bold text-white">{reg.event.date} @ {reg.event.time}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-gold/50 uppercase tracking-widest">Branch/Year</p>
                <p className="font-bold text-white">{reg.branch} - {reg.year}</p>
              </div>
              <div className="sm:col-span-2 flex flex-col items-center pt-4 space-y-4">
                <div className="p-6 bg-white rounded-3xl border-4 border-gold shadow-[0_0_30px_rgba(212,175,55,0.3)]">
                  <QRCodeSVG 
                    id="pass-qr"
                    value={`https://eleglextron.com/success?id=${reg.college_id}`}
                    size={160}
                    level="M"
                    includeMargin={true}
                  />
                </div>
                <button
                  onClick={() => {
                    const svg = document.getElementById('pass-qr');
                    if (svg) {
                      const svgData = new XMLSerializer().serializeToString(svg);
                      const canvas = document.createElement("canvas");
                      const ctx = canvas.getContext("2d");
                      const img = new Image();
                      img.onload = () => {
                        canvas.width = img.width;
                        canvas.height = img.height;
                        ctx?.drawImage(img, 0, 0);
                        const pngFile = canvas.toDataURL("image/png");
                        const downloadLink = document.createElement("a");
                        downloadLink.download = `ELEGLEXTRON_Pass_${reg.college_id}.png`;
                        downloadLink.href = pngFile;
                        downloadLink.click();
                      };
                      img.src = "data:image/svg+xml;base64," + btoa(svgData);
                    }
                  }}
                  className="flex items-center px-4 py-2 bg-gold/10 text-gold rounded-lg text-xs font-bold hover:bg-gold/20 transition-all border border-gold/20"
                >
                  <Download className="w-3 h-3 mr-2" /> Save QR
                </button>
                <div className="flex items-center space-x-2 text-gold/60">
                  <Camera className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Scan to Verify Pass</span>
                </div>
              </div>
              {Object.entries(reg.metadata || {}).map(([key, value]) => (
                <div key={key} className="space-y-1">
                  <p className="text-[10px] font-bold text-gold/50 uppercase tracking-widest">{key}</p>
                  <p className="font-bold text-white">{value as string}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 space-y-4">
            <div className="flex items-center justify-center space-x-2 text-emerald-400 bg-emerald-500/10 py-3 rounded-xl border border-emerald-500/20">
              <ShieldCheck className="w-4 h-4" />
              <p className="text-sm font-medium">Registration Stored in Database Successfully</p>
            </div>
            <div className="flex items-center justify-center space-x-2 text-gold bg-gold/10 py-3 rounded-xl border border-gold/20">
              <Info className="w-4 h-4" />
              <p className="text-sm font-medium">Show this pass at the venue for entry.</p>
            </div>
            <button 
              onClick={() => {
                const shareUrl = `https://eleglextron.com/success?id=${reg.college_id}`;
                if (navigator.share) {
                  navigator.share({
                    title: 'ELEGLEXTRON 2026 Participation Pass',
                    text: `Check out my participation pass for ${reg.event.name}!`,
                    url: shareUrl,
                  }).catch(() => {
                    navigator.clipboard.writeText(shareUrl);
                    alert('Pass link copied to clipboard!');
                  });
                } else {
                  navigator.clipboard.writeText(shareUrl);
                  alert('Pass link copied to clipboard!');
                }
              }}
              className="w-full py-4 bg-slate-800 text-white rounded-xl font-display font-bold text-lg hover:bg-slate-700 transition-all flex items-center justify-center border border-gold/20 tracking-tight"
            >
              <Share2 className="w-5 h-5 mr-2" /> Share Pass
            </button>
            <button 
              onClick={() => window.print()}
              className="w-full py-4 bg-gold text-black rounded-xl font-display font-bold text-lg hover:bg-gold-light transition-all flex items-center justify-center shadow-[0_0_20px_rgba(212,175,55,0.3)] tracking-tight"
            >
              Print Pass
            </button>
            <Link to="/" className="block w-full text-center py-2 text-gold/60 hover:text-gold font-medium">
              Return to Home
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const AdminLogin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.username === 'Bhanuteja' && formData.password === '7780602604') {
      localStorage.setItem('admin_auth', btoa(`${formData.username}:${formData.password}`));
      navigate('/admin/dashboard');
    } else {
      setError('Invalid credentials. Access denied.');
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-32">
      <div className="glass p-10 rounded-[2.5rem] space-y-8">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 bg-gold rounded-2xl flex items-center justify-center mx-auto text-black mb-4">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-display font-bold text-white tracking-tight">Admin Portal</h1>
          <p className="text-slate-400">Enter your secret credentials to continue.</p>
        </div>

        {error && <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium">{error}</div>}

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-gold/70 ml-1">Username</label>
            <input 
              required
              type="text" 
              className="input-field"
              value={formData.username}
              onChange={e => setFormData({...formData, username: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-gold/70 ml-1">Password</label>
            <input 
              required
              type="password" 
              className="input-field"
              value={formData.password}
              onChange={e => setFormData({...formData, password: e.target.value})}
            />
          </div>
          <button type="submit" className="btn-primary w-full py-4 text-lg">
            Login as Admin
          </button>
        </form>
      </div>
    </div>
  );
};

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'registrations' | 'events' | 'settings' | 'coordinators'>('registrations');
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [coordinators, setCoordinators] = useState<Coordinator[]>([]);
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [isAddingEvent, setIsAddingEvent] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [isAddingCoordinator, setIsAddingCoordinator] = useState(false);
  const [editingCoordinator, setEditingCoordinator] = useState<Coordinator | null>(null);
  const [isLive, setIsLive] = useState(false);
  const [notifications, setNotifications] = useState<{id: string, message: string}[]>([]);

  const auth = localStorage.getItem('admin_auth');

  useEffect(() => {
    if (!auth) {
      navigate('/admin-login');
      return;
    }
    fetchData();

    let ws: WebSocket | null = null;
    let reconnectTimeout: NodeJS.Timeout;

    const connect = () => {
      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      ws = new WebSocket(`${protocol}//${window.location.host}`);

      ws.onopen = () => {
        setIsLive(true);
        console.log('Admin Live Sync Connected');
      };

      ws.onclose = () => {
        setIsLive(false);
        console.log('Admin Live Sync Disconnected. Retrying...');
        reconnectTimeout = setTimeout(connect, 3000);
      };

      ws.onmessage = (event) => {
        const data = JSON.parse(event.data);
        if (data.type === 'NEW_REGISTRATION') {
          setRegistrations(prev => {
            if (prev.some(r => r.id === data.registration.id)) return prev;
            return [data.registration, ...prev];
          });
          
          // Add notification
          const id = Math.random().toString(36).substring(7);
          setNotifications(prev => [...prev, { id, message: `New registration: ${data.registration.student_name} for ${data.registration.event_name}` }]);
          
          // Auto-remove notification after 5 seconds
          setTimeout(() => {
            setNotifications(prev => prev.filter(n => n.id !== id));
          }, 5000);
        }
      };
    };

    connect();

    return () => {
      if (ws) ws.close();
      clearTimeout(reconnectTimeout);
    };
  }, [auth]);

  const fetchData = async () => {
    const headers = { 'Authorization': `Basic ${auth}` };
    const [regRes, eventRes, settingsRes, coordRes] = await Promise.all([
      fetch('/api/admin/registrations', { headers }),
      fetch('/api/events'),
      fetch('/api/settings'),
      fetch('/api/coordinators')
    ]);
    if (regRes.ok) setRegistrations(await regRes.json());
    if (eventRes.ok) setEvents(await eventRes.json());
    if (settingsRes.ok) setSettings(await settingsRes.json());
    if (coordRes.ok) setCoordinators(await coordRes.json());
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_auth');
    navigate('/');
  };

  const handleDeleteEvent = async (id: number) => {
    if (!confirm('Are you sure you want to delete this event?')) return;
    const res = await fetch(`/api/admin/events/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Basic ${auth}` }
    });
    if (res.ok) fetchData();
  };

  const [eventForm, setEventForm] = useState<Partial<Event>>({
    name: '', type: 'sport', rules: '', venue: '', date: '', time: '', description: '', student_coordinator: '', faculty_coordinator: ''
  });

  const handleSaveEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = editingEvent ? 'PUT' : 'POST';
    const url = editingEvent ? `/api/admin/events/${editingEvent.id}` : '/api/admin/events';
    
    const res = await fetch(url, {
      method,
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Basic ${auth}`
      },
      body: JSON.stringify(eventForm)
    });

    if (res.ok) {
      setIsAddingEvent(false);
      setEditingEvent(null);
      setEventForm({ name: '', type: 'sport', rules: '', venue: '', date: '', time: '', description: '' });
      fetchData();
    }
  };

  const [coordinatorForm, setCoordinatorForm] = useState<Partial<Coordinator>>({
    name: '', type: 'Faculty', contact: '', department: '', designation: ''
  });

  const handleSaveCoordinator = async (e: React.FormEvent) => {
    e.preventDefault();
    const method = editingCoordinator ? 'PUT' : 'POST';
    const url = editingCoordinator ? `/api/admin/coordinators/${editingCoordinator.id}` : '/api/admin/coordinators';
    
    const res = await fetch(url, {
      method,
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Basic ${auth}`
      },
      body: JSON.stringify(coordinatorForm)
    });

    if (res.ok) {
      setIsAddingCoordinator(false);
      setEditingCoordinator(null);
      setCoordinatorForm({ name: '', type: 'Faculty', contact: '', department: '', designation: '' });
      fetchData();
    }
  };

  const handleDeleteCoordinator = async (id: number) => {
    if (!confirm('Are you sure you want to delete this coordinator?')) return;
    const res = await fetch(`/api/admin/coordinators/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Basic ${auth}` }
    });
    if (res.ok) fetchData();
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/admin/settings', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        'Authorization': `Basic ${auth}`
      },
      body: JSON.stringify(settings)
    });
    if (res.ok) alert('Settings saved successfully!');
  };

  const downloadCSV = () => {
    if (registrations.length === 0) {
      alert("No registrations to download.");
      return;
    }

    const headers = ["ID", "Unique ID", "Student Name", "College ID", "Contact", "Branch", "Year", "Event", "Additional Info"];
    const rows = registrations.map(reg => [
      reg.id,
      reg.unique_reg_id,
      reg.student_name,
      reg.college_id,
      reg.contact_number,
      reg.branch,
      reg.year,
      reg.event_name,
      JSON.stringify(reg.metadata)
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `registrations_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-8 relative">
      {/* Real-time Notifications */}
      <div className="fixed top-24 right-6 z-[100] space-y-3 pointer-events-none">
        <AnimatePresence>
          {notifications.map(n => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.9 }}
              className="bg-gold text-black p-4 rounded-2xl shadow-2xl border border-white/20 flex items-center space-x-3 pointer-events-auto min-w-[300px]"
            >
              <div className="w-10 h-10 bg-black/10 rounded-full flex items-center justify-center">
                <Info className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <p className="text-[10px] font-black uppercase tracking-widest opacity-50">New Registration</p>
                <p className="font-bold text-sm leading-tight">{n.message}</p>
              </div>
              <button 
                onClick={() => setNotifications(prev => prev.filter(notif => notif.id !== n.id))}
                className="p-1 hover:bg-black/10 rounded-lg transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center space-x-6">
          <FieryEagle className="w-24 h-24" showText={false} />
          <div>
            <h1 className="text-4xl font-display font-bold text-white tracking-tight">Admin Dashboard</h1>
            <div className="flex items-center space-x-2">
              <p className="text-slate-400 font-medium tracking-tight uppercase">Welcome back, Bhanuteja. Manage ELEGLEXTRON here.</p>
              <div className={cn(
                "flex items-center space-x-1 px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-widest border",
                isLive ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" : "bg-red-500/10 text-red-500 border-red-500/20"
              )}>
                <div className={cn("w-1.5 h-1.5 rounded-full", isLive ? "bg-emerald-500 animate-pulse" : "bg-red-500")} />
                <span>{isLive ? "Live Sync Active" : "Offline"}</span>
              </div>
            </div>
          </div>
        </div>
        <button onClick={handleLogout} className="flex items-center px-4 py-2 text-red-primary font-bold hover:bg-red-primary/10 rounded-xl transition-all">
          <LogOut className="w-5 h-5 mr-2" /> Logout
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-slate-900 p-6 rounded-3xl border border-gold/10 shadow-sm">
          <p className="text-[10px] font-bold text-gold/40 uppercase tracking-[0.2em] mb-2">Total Registrations</p>
          <p className="text-4xl font-display font-bold text-gold tracking-tight">{registrations.length}</p>
        </div>
        <div className="bg-slate-900 p-6 rounded-3xl border border-gold/10 shadow-sm">
          <p className="text-[10px] font-bold text-gold/40 uppercase tracking-[0.2em] mb-2">Active Events</p>
          <p className="text-4xl font-display font-bold text-red-primary tracking-tight">{events.length}</p>
        </div>
        <div className="bg-slate-900 p-6 rounded-3xl border border-gold/10 shadow-sm">
          <p className="text-[10px] font-bold text-gold/40 uppercase tracking-[0.2em] mb-2">Departments</p>
          <p className="text-4xl font-display font-bold text-white tracking-tight">
            {new Set(registrations.map(r => r.branch)).size}
          </p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gold/10">
        <div className="flex space-x-8">
          <button 
            onClick={() => setActiveTab('registrations')}
            className={cn(
              "px-2 py-4 font-display font-bold text-sm transition-all border-b-2 tracking-tight",
              activeTab === 'registrations' ? "border-gold text-gold" : "border-transparent text-slate-500 hover:text-slate-300"
            )}
          >
            Registrations ({registrations.length})
          </button>
          <button 
            onClick={() => setActiveTab('events')}
            className={cn(
              "px-2 py-4 font-display font-bold text-sm transition-all border-b-2 tracking-tight",
              activeTab === 'events' ? "border-gold text-gold" : "border-transparent text-slate-500 hover:text-slate-300"
            )}
          >
            Manage Events ({events.length})
          </button>
          <button 
            onClick={() => setActiveTab('coordinators')}
            className={cn(
              "px-2 py-4 font-display font-bold text-sm transition-all border-b-2 tracking-tight",
              activeTab === 'coordinators' ? "border-gold text-gold" : "border-transparent text-slate-500 hover:text-slate-300"
            )}
          >
            Coordinators ({coordinators.length})
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={cn(
              "px-2 py-4 font-display font-bold text-sm transition-all border-b-2 tracking-tight",
              activeTab === 'settings' ? "border-gold text-gold" : "border-transparent text-slate-500 hover:text-slate-300"
            )}
          >
            General Settings
          </button>
        </div>

        {activeTab === 'registrations' && (
          <button 
            onClick={downloadCSV}
            className="mb-2 md:mb-0 flex items-center px-4 py-2 bg-gold/10 text-gold font-bold rounded-xl border border-gold/20 hover:bg-gold/20 transition-all text-sm"
          >
            <Download className="w-4 h-4 mr-2" /> Download CSV
          </button>
        )}
      </div>

      {activeTab === 'registrations' ? (
        <div className="bg-slate-900 rounded-3xl border border-gold/10 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-black border-b border-gold/20">
                <tr>
                  <th className="px-6 py-4 text-[10px] font-display font-bold uppercase tracking-[0.2em] text-gold/40">Student Name</th>
                  <th className="px-6 py-4 text-[10px] font-display font-bold uppercase tracking-[0.2em] text-gold/40">College ID</th>
                  <th className="px-6 py-4 text-[10px] font-display font-bold uppercase tracking-[0.2em] text-gold/40">Contact</th>
                  <th className="px-6 py-4 text-[10px] font-display font-bold uppercase tracking-[0.2em] text-gold/40">Branch/Year</th>
                  <th className="px-6 py-4 text-[10px] font-display font-bold uppercase tracking-[0.2em] text-gold/40">Event</th>
                  <th className="px-6 py-4 text-[10px] font-display font-bold uppercase tracking-[0.2em] text-gold/40">Additional Info</th>
                  <th className="px-6 py-4 text-[10px] font-display font-bold uppercase tracking-[0.2em] text-gold/40">Unique ID</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold/5">
                {registrations.map(reg => (
                  <tr key={reg.id} className="hover:bg-gold/5 transition-colors">
                    <td className="px-6 py-4 font-bold text-white">{reg.student_name}</td>
                    <td className="px-6 py-4 text-slate-400 font-mono">{reg.college_id}</td>
                    <td className="px-6 py-4 text-slate-400">{reg.contact_number}</td>
                    <td className="px-6 py-4 text-slate-400">{reg.branch} - {reg.year}</td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-gold/10 text-gold rounded-full text-xs font-bold">
                        {reg.event_name}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-400">
                      {Object.entries(reg.metadata || {}).map(([k, v]) => (
                        <div key={k}><span className="font-bold text-gold/50">{k}:</span> {v as string}</div>
                      ))}
                    </td>
                    <td className="px-6 py-4 font-black text-gold">{reg.unique_reg_id}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : activeTab === 'events' ? (
        <div className="space-y-6">
          <div className="flex justify-end">
            <button 
              onClick={() => { setIsAddingEvent(true); setEditingEvent(null); setEventForm({ name: '', type: 'sport', rules: '', venue: '', date: '', time: '', description: '', student_coordinator: '', faculty_coordinator: '' }); }}
              className="btn-primary flex items-center"
            >
              <Plus className="w-5 h-5 mr-2" /> Add New Event
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {events.map(event => (
              <div key={event.id} className="bg-slate-900 p-6 rounded-3xl border border-gold/10 shadow-sm flex justify-between items-start">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <span className={cn(
                      "px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-widest",
                      event.type === 'sport' ? "bg-gold/10 text-gold" : "bg-red-primary/10 text-red-primary"
                    )}>
                      {event.type}
                    </span>
                    <h3 className="text-xl font-bold text-white">{event.name}</h3>
                  </div>
                  <p className="text-sm text-slate-400">{event.venue} • {event.date}</p>
                </div>
                <div className="flex space-x-2">
                  <button 
                    onClick={() => { setEditingEvent(event); setEventForm(event); setIsAddingEvent(true); }}
                    className="p-2 text-slate-500 hover:text-gold hover:bg-gold/10 rounded-lg transition-all"
                  >
                    <Edit className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={() => handleDeleteEvent(event.id)}
                    className="p-2 text-slate-500 hover:text-red-primary hover:bg-red-primary/10 rounded-lg transition-all"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : activeTab === 'coordinators' ? (
        <div className="space-y-6">
          <div className="flex justify-end">
            <button 
              onClick={() => { setIsAddingCoordinator(true); setEditingCoordinator(null); setCoordinatorForm({ name: '', type: 'Faculty', contact: '', department: '', designation: '' }); }}
              className="btn-primary flex items-center"
            >
              <Plus className="w-5 h-5 mr-2" /> Add Coordinator
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coordinators.map(coord => (
              <div key={coord.id} className="bg-slate-900 p-6 rounded-3xl border border-gold/10 shadow-sm flex justify-between items-start">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <span className={cn(
                      "px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-widest",
                      coord.type === 'Faculty' ? "bg-purple-500/10 text-purple-500" : "bg-emerald-500/10 text-emerald-500"
                    )}>
                      {coord.type}
                    </span>
                    <h3 className="text-xl font-bold text-white">{coord.name}</h3>
                  </div>
                  <p className="text-sm text-slate-400">{coord.designation} • {coord.department}</p>
                  <p className="text-xs text-gold/60">{coord.contact}</p>
                </div>
                <div className="flex space-x-2">
                  <button 
                    onClick={() => { setEditingCoordinator(coord); setCoordinatorForm(coord); setIsAddingCoordinator(true); }}
                    className="p-2 text-slate-500 hover:text-gold hover:bg-gold/10 rounded-lg transition-all"
                  >
                    <Edit className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={() => handleDeleteCoordinator(coord.id)}
                    className="p-2 text-slate-500 hover:text-red-primary hover:bg-red-primary/10 rounded-lg transition-all"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="max-w-2xl bg-slate-900 p-8 rounded-3xl border border-gold/10 shadow-sm">
          <h2 className="text-2xl font-bold mb-6 text-white">Portal Settings</h2>
          <form onSubmit={handleSaveSettings} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gold/70">College Name</label>
              <input 
                className="input-field"
                value={settings.college_name || ''}
                onChange={e => setSettings({...settings, college_name: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gold/70">College Location</label>
              <input 
                className="input-field"
                value={settings.college_location || ''}
                onChange={e => setSettings({...settings, college_location: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gold/70">Fest Name</label>
              <input 
                className="input-field"
                value={settings.fest_name || ''}
                onChange={e => setSettings({...settings, fest_name: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gold/70">Fest Description</label>
              <textarea 
                className="input-field min-h-[100px]"
                value={settings.fest_description || ''}
                onChange={e => setSettings({...settings, fest_description: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gold/70">Custom Registration Fields (Comma separated)</label>
              <input 
                placeholder="e.g. Team Members, Phone Number"
                className="input-field"
                value={settings.registration_custom_fields || ''}
                onChange={e => setSettings({...settings, registration_custom_fields: e.target.value})}
              />
              <p className="text-xs text-slate-500 italic">These fields will appear on the registration form.</p>
            </div>
            <button type="submit" className="btn-primary w-full py-4 uppercase tracking-widest">
              Save Settings
            </button>
          </form>
        </div>
      )}

      {/* Coordinator Modal */}
      <AnimatePresence>
        {isAddingCoordinator && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddingCoordinator(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative bg-black w-full max-w-md rounded-[2.5rem] p-8 md:p-10 shadow-2xl border border-gold/20"
            >
              <h2 className="text-2xl font-display font-bold text-white mb-6 tracking-tight">
                {editingCoordinator ? 'Edit Coordinator' : 'Add Coordinator'}
              </h2>
              <form onSubmit={handleSaveCoordinator} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gold/70">Name</label>
                  <input 
                    required
                    className="input-field"
                    value={coordinatorForm.name}
                    onChange={e => setCoordinatorForm({...coordinatorForm, name: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gold/70">Type</label>
                    <select 
                      className="input-field"
                      value={coordinatorForm.type}
                      onChange={e => setCoordinatorForm({...coordinatorForm, type: e.target.value as any})}
                    >
                      <option value="Faculty">Faculty</option>
                      <option value="Student">Student</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gold/70">Department</label>
                    <input 
                      className="input-field"
                      value={coordinatorForm.department}
                      onChange={e => setCoordinatorForm({...coordinatorForm, department: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gold/70">Designation</label>
                  <input 
                    className="input-field"
                    value={coordinatorForm.designation}
                    onChange={e => setCoordinatorForm({...coordinatorForm, designation: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-gold/70">Contact</label>
                  <input 
                    className="input-field"
                    value={coordinatorForm.contact}
                    onChange={e => setCoordinatorForm({...coordinatorForm, contact: e.target.value})}
                  />
                </div>
                <div className="flex justify-end space-x-4 pt-4">
                  <button 
                    type="button"
                    onClick={() => setIsAddingCoordinator(false)}
                    className="px-6 py-3 text-slate-500 font-bold hover:text-white transition-all"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary px-8 py-3">
                    Save Coordinator
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {isAddingEvent && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddingEvent(false)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative bg-black w-full max-w-2xl rounded-[2.5rem] p-8 md:p-12 shadow-2xl overflow-y-auto max-h-[90vh] border border-gold/20"
            >
              <h2 className="text-3xl font-display font-bold text-white mb-8 tracking-tight">
                {editingEvent ? 'Edit Event' : 'Add New Event'}
              </h2>
              <form onSubmit={handleSaveEvent} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gold/70">Event Name</label>
                    <input 
                      required
                      className="input-field"
                      value={eventForm.name}
                      onChange={e => setEventForm({...eventForm, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gold/70">Type</label>
                    <select 
                      className="input-field"
                      value={eventForm.type}
                      onChange={e => setEventForm({...eventForm, type: e.target.value as any})}
                    >
                      <option value="sport">Sport</option>
                      <option value="technical">Technical</option>
                      <option value="non-technical">Non-Technical</option>
                      <option value="special">Special</option>
                      <option value="cultural">Cultural</option>
                      <option value="traditional">Traditional Day</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gold/70">Description</label>
                  <textarea 
                    className="input-field min-h-[100px]"
                    value={eventForm.description}
                    onChange={e => setEventForm({...eventForm, description: e.target.value})}
                  />
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gold/70">Venue</label>
                    <input 
                      className="input-field"
                      value={eventForm.venue}
                      onChange={e => setEventForm({...eventForm, venue: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gold/70">Date</label>
                    <input 
                      type="date"
                      className="input-field"
                      value={eventForm.date}
                      onChange={e => setEventForm({...eventForm, date: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-gold/70">Time</label>
                    <input 
                      type="time"
                      className="input-field"
                      value={eventForm.time}
                      onChange={e => setEventForm({...eventForm, time: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-gold/70">Rules</label>
                  <textarea 
                    className="input-field min-h-[80px]"
                    value={eventForm.rules}
                    onChange={e => setEventForm({...eventForm, rules: e.target.value})}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gold/50 uppercase tracking-widest">Student Coordinator</label>
                    <input 
                      type="text" 
                      className="input-field"
                      value={eventForm.student_coordinator}
                      onChange={e => setEventForm({...eventForm, student_coordinator: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gold/50 uppercase tracking-widest">Faculty Coordinator</label>
                    <input 
                      type="text" 
                      className="input-field"
                      value={eventForm.faculty_coordinator}
                      onChange={e => setEventForm({...eventForm, faculty_coordinator: e.target.value})}
                    />
                  </div>
                </div>
                <div className="flex justify-end space-x-4 pt-4">
                  <button 
                    type="button"
                    onClick={() => setIsAddingEvent(false)}
                    className="px-6 py-3 text-slate-500 font-bold hover:text-white transition-all"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary px-10">
                    {editingEvent ? 'Update Event' : 'Create Event'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  const [settings, setSettings] = useState<Record<string, string>>({});

  useEffect(() => {
    fetch('/api/settings')
      .then(res => res.json())
      .then(setSettings);
  }, []);

  return (
    <Router>
      <div className="min-h-screen flex flex-col relative bg-black">
        {/* Global Background Image */}
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
          <img 
            src={LOGO_URL} 
            className="w-full h-full object-cover opacity-10 scale-110 blur-sm"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
        </div>

        <div className="relative z-10 flex flex-col min-h-screen">
          <Navbar settings={settings} />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home settings={settings} />} />
              <Route path="/events" element={<EventsList />} />
              <Route path="/register" element={<RegistrationForm settings={settings} />} />
              <Route path="/find-pass" element={<FindRegistration />} />
              <Route path="/success" element={<SuccessPage />} />
              <Route path="/admin-login" element={<AdminLogin />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
            </Routes>
          </main>
          <Footer settings={settings} />
        </div>
      </div>
    </Router>
  );
}
