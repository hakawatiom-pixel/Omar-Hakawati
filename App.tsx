
import React, { useState, useEffect } from 'react';
import { DATA } from './constants';
import { Language } from './types';
import { 
  Globe, 
  MapPin, 
  Mail, 
  Phone, 
  Briefcase, 
  GraduationCap, 
  Wrench, 
  Award, 
  ChevronRight, 
  ExternalLink,
  ChevronLeft,
  Menu,
  X,
  Languages,
  Share2,
  Check
} from 'lucide-react';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const data = DATA[lang];
  const isRtl = lang === 'ar';

  const toggleLang = () => {
    setLang(prev => prev === 'en' ? 'ar' : 'en');
    setMobileMenuOpen(false);
  };

  const handleShare = async () => {
    const shareData = {
      title: data.name,
      text: `${data.name} | ${data.title}`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.error('Error sharing:', err);
      }
    } else {
      // Fallback: Copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const navItems = [
    { label: data.labels.profile, id: 'profile' },
    { label: data.labels.experience, id: 'experience' },
    { label: data.labels.skills, id: 'skills' },
    { label: data.labels.education, id: 'education' },
  ];

  return (
    <div className={`min-h-screen selection:bg-blue-500/30 transition-colors duration-500 ${isRtl ? 'rtl font-arabic' : 'font-sans text-left'}`}>
      
      {/* Floating Buttons Container */}
      <div className={`fixed bottom-8 ${isRtl ? 'left-8' : 'right-8'} z-50 flex flex-col gap-4 items-end`}>
        {/* Share Button */}
        <button 
          onClick={handleShare}
          className="p-4 rounded-full glass border border-white/10 hover:bg-white/10 hover:scale-110 transition-all duration-300 shadow-2xl group flex items-center gap-2"
        >
          {copied ? <Check className="w-6 h-6 text-green-400" /> : <Share2 className="w-6 h-6 text-white" />}
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 text-sm font-bold text-white whitespace-nowrap">
            {copied ? (lang === 'en' ? 'Link Copied!' : 'تم نسخ الرابط!') : (lang === 'en' ? 'Share Portfolio' : 'مشاركة الملف')}
          </span>
        </button>

        {/* Language Toggle */}
        <button 
          onClick={toggleLang}
          className="p-4 rounded-full glass border border-blue-500/30 hover:bg-blue-600 hover:scale-110 transition-all duration-300 shadow-2xl group flex items-center gap-2"
          aria-label="Toggle Language"
        >
          <Languages className="w-6 h-6 text-white" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 text-sm font-bold text-white whitespace-nowrap">
            {lang === 'en' ? 'العربية' : 'English'}
          </span>
        </button>
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass py-4 shadow-xl' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-black font-black text-xl shadow-lg">
              O
            </div>
            <span className={`text-xl font-bold tracking-tight hidden sm:block ${isRtl ? 'mr-3' : 'ml-3'}`}>
              {data.name}
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {navItems.map(item => (
              <a 
                key={item.id} 
                href={`#${item.id}`} 
                className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="h-4 w-[1px] bg-gray-800" />
            <button 
              onClick={toggleLang}
              className="px-4 py-1.5 rounded-full border border-gray-700 text-xs font-bold hover:bg-white hover:text-black transition-all flex items-center gap-2"
            >
              <Globe className="w-3.5 h-3.5" />
              {lang === 'en' ? 'AR' : 'EN'}
            </button>
          </div>

          <button 
            className="md:hidden p-2 text-gray-400"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 md:hidden glass pt-24 px-6 animate-in fade-in duration-300">
          <div className="flex flex-col gap-6">
            {navItems.map(item => (
              <a 
                key={item.id} 
                href={`#${item.id}`} 
                className="text-2xl font-bold text-gray-100"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <button 
              onClick={toggleLang}
              className="mt-4 flex items-center gap-2 text-xl font-bold text-blue-400"
            >
              <Globe className="w-5 h-5" />
              {lang === 'en' ? 'تبديل للغة العربية' : 'Switch to English'}
            </button>
            <button 
              onClick={handleShare}
              className="flex items-center gap-2 text-xl font-bold text-white"
            >
              <Share2 className="w-5 h-5" />
              {lang === 'en' ? 'Share Portfolio' : 'مشاركة الملف الشخصي'}
            </button>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 md:pt-60 md:pb-40 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/10 blur-[120px] rounded-full" />
        </div>

        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <span className="text-blue-500 font-bold tracking-widest text-sm uppercase px-3 py-1 glass rounded-full">
                {data.location}
              </span>
              <button 
                onClick={handleShare}
                className="text-xs font-bold text-gray-400 hover:text-white transition-colors flex items-center gap-1.5 uppercase tracking-tighter"
              >
                <Share2 className="w-3.5 h-3.5" />
                {lang === 'en' ? 'Share Link' : 'مشاركة الرابط'}
              </button>
            </div>
            
            <h1 className="text-5xl md:text-8xl font-black leading-tight gradient-text mb-6">
              {data.name}
            </h1>
            <p className="text-xl md:text-3xl text-gray-400 font-medium mb-10 max-w-2xl leading-relaxed">
              {data.title}
            </p>
            
            <div className="flex flex-wrap gap-6 mb-16">
              <a href={`mailto:${data.contact.email}`} className="flex items-center gap-3 text-gray-300 hover:text-white group">
                <div className="w-10 h-10 rounded-full glass flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <span>{data.contact.email}</span>
              </a>
              {data.contact.phones.map((phone, idx) => (
                <a key={idx} href={`tel:${phone}`} className="flex items-center gap-3 text-gray-300 hover:text-white group">
                  <div className="w-10 h-10 rounded-full glass flex items-center justify-center group-hover:bg-white/10 transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <span>{phone}</span>
                </a>
              ))}
            </div>

            <div id="profile" className="scroll-mt-32 max-w-3xl">
              <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="w-8 h-[1px] bg-gray-700"></span>
                {data.labels.profile}
              </h3>
              <p className="text-lg md:text-xl text-gray-300 leading-relaxed font-light">
                {data.profile}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 flex items-center gap-4">
            <Briefcase className="w-10 h-10 text-blue-500" />
            {data.labels.experience}
          </h2>

          <div className="space-y-12">
            {data.experience.map((exp, idx) => (
              <div key={idx} className="relative group">
                <div className="grid md:grid-cols-[240px_1fr] gap-8">
                  <div className={`text-gray-500 font-bold pt-1 ${isRtl ? 'md:text-left' : 'md:text-right'}`}>
                    {exp.period}
                  </div>
                  <div className="glass p-8 rounded-2xl group-hover:bg-white/[0.05] transition-all duration-500 border-l-4 border-l-blue-600 shadow-lg">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                      <div>
                        <h3 className="text-2xl font-bold text-white mb-1">{exp.role}</h3>
                        <p className="text-blue-400 font-semibold">{exp.company}</p>
                        {exp.department && (
                          <span className="text-xs font-bold px-2 py-1 bg-gray-800 text-gray-400 rounded mt-2 inline-block">
                            {exp.department}
                          </span>
                        )}
                      </div>
                    </div>
                    <ul className="space-y-4">
                      {exp.description.map((desc, i) => (
                        <li key={i} className="flex gap-3 text-gray-400 leading-relaxed">
                          {isRtl ? <ChevronLeft className="w-5 h-5 flex-shrink-0 text-blue-500 mt-1" /> : <ChevronRight className="w-5 h-5 flex-shrink-0 text-blue-500 mt-1" />}
                          <span>{desc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Grid */}
      <section id="skills" className="py-24 bg-[#050a14] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 flex items-center gap-4">
            <Wrench className="w-10 h-10 text-purple-500" />
            {data.labels.skills}
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.skills.map((skillGroup, idx) => (
              <div key={idx} className="glass p-10 rounded-3xl border-t-2 border-t-purple-500/20 hover:scale-[1.02] transition-transform shadow-xl">
                <h3 className="text-xl font-bold mb-8 text-white flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                  {skillGroup.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill, i) => (
                    <span key={i} className="px-4 py-2 bg-white/5 rounded-full text-sm text-gray-300 border border-white/5 hover:bg-white/10 transition-colors">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
            
            {/* Soft Skills/Tools - Visual Fill */}
            <div className="glass p-10 rounded-3xl border-t-2 border-t-blue-500/20 flex flex-col justify-between shadow-xl">
              <div>
                <h3 className="text-xl font-bold mb-6 text-white">{lang === 'en' ? 'Software Proficiency' : 'إتقان البرمجيات'}</h3>
                <div className="space-y-4">
                  {[
                    {name: 'Adobe Creative Suite', level: 95},
                    {name: 'Motion Graphics', level: 85},
                    {name: 'UI/UX Design', level: 90},
                    {name: 'VOD Strategy', level: 92}
                  ].map((tool, i) => (
                    <div key={i}>
                      <div className="flex justify-between text-xs font-bold text-gray-500 mb-1">
                        <span>{tool.name}</span>
                        <span>{tool.level}%</span>
                      </div>
                      <div className="h-1 w-full bg-gray-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-blue-500 rounded-full transition-all duration-1000" 
                          style={{ width: `${tool.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education & Certs */}
      <section id="education" className="py-24 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl font-bold mb-12 flex items-center gap-4">
              <GraduationCap className="w-8 h-8 text-blue-500" />
              {data.labels.education}
            </h2>
            <div className="glass p-8 rounded-2xl relative overflow-hidden group shadow-lg">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -mr-10 -mt-10" />
              <h3 className="text-xl font-bold text-white mb-2">{data.education.degree}</h3>
              <p className="text-blue-400 font-medium mb-4">{data.education.institution}</p>
              <div className="flex items-center gap-2 text-gray-500 font-bold text-sm">
                <ChevronRight className={`w-4 h-4 ${isRtl ? 'rotate-180' : ''}`} />
                {data.education.period}
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-3xl font-bold mb-12 flex items-center gap-4">
              <Award className="w-8 h-8 text-yellow-500" />
              {data.labels.certifications}
            </h2>
            <div className="space-y-4">
              {data.certifications.map((cert, idx) => (
                <div key={idx} className={`glass p-5 rounded-xl border-l-2 border-l-yellow-500/50 flex items-center gap-4 hover:translate-x-2 transition-transform cursor-default shadow-md`}>
                  <div className="w-10 h-10 rounded-lg bg-yellow-500/10 flex items-center justify-center text-yellow-500">
                    <Award className="w-5 h-5" />
                  </div>
                  <span className="text-gray-300 font-medium">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-black font-black text-2xl mx-auto mb-8 shadow-2xl">
            O
          </div>
          <h3 className="text-2xl font-bold mb-4">{data.name}</h3>
          <p className="text-gray-500 mb-6">{data.title}</p>
          
          <div className="flex justify-center gap-4 mb-10">
            <button 
              onClick={toggleLang}
              className="px-6 py-2 rounded-full glass border border-gray-800 text-sm font-bold text-blue-400 hover:bg-blue-600 hover:text-white transition-all inline-flex items-center gap-2"
            >
              <Languages className="w-4 h-4" />
              {lang === 'en' ? 'Arabic' : 'العربية'}
            </button>
            <button 
              onClick={handleShare}
              className="px-6 py-2 rounded-full glass border border-gray-800 text-sm font-bold text-white hover:bg-white hover:text-black transition-all inline-flex items-center gap-2"
            >
              <Share2 className="w-4 h-4" />
              {lang === 'en' ? 'Share' : 'مشاركة'}
            </button>
          </div>

          <div className="flex justify-center flex-wrap gap-6 mb-12">
             <a href={`mailto:${data.contact.email}`} className="text-gray-400 hover:text-white transition-colors" title={data.contact.email}>
              <Mail className="w-6 h-6" />
             </a>
             {data.contact.phones.map((phone, idx) => (
               <a key={idx} href={`tel:${phone}`} className="text-gray-400 hover:text-white transition-colors" title={phone}>
                <Phone className="w-6 h-6" />
               </a>
             ))}
             <a href="#" className="text-gray-400 hover:text-white transition-colors">
              <ExternalLink className="w-6 h-6" />
             </a>
          </div>
          <p className="text-xs text-gray-700 uppercase tracking-widest">
            © {new Date().getFullYear()} Omar Alhakawati. {lang === 'en' ? 'All rights reserved.' : 'جميع الحقوق محفوظة.'}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
