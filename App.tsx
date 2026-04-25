import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RiderProfileModal from './components/RiderProfileModal';
import ApplySection from './components/ApplySection';
import AboutSection from './components/AboutSection';
import Footer from './components/Footer';
import RidersGridComponent from './components/RidersGrid';
import AdminDashboard from './components/AdminDashboard';
import { Rider } from './types';

type Tab = 'home' | 'riders' | 'about' | 'apply' | 'admin';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [selectedRider, setSelectedRider] = useState<Rider | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const transitionVariants = {
    initial: { x: '100%', skewX: '-10deg' },
    animate: { x: '-100%', skewX: '-10deg' },
    exit: { x: '-100%', skewX: '-10deg' }
  };

  return (
    <div className="relative min-h-screen font-sans selection:bg-brand-purple/30 overflow-hidden bg-brand-black">
      {/* Background Ambient Glows */}
      <div className="fixed top-[-10%] right-[-10%] w-[600px] h-[600px] bg-brand-purple/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-brand-purple/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Custom Cursor */}
      <motion.div 
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-brand-purple pointer-events-none z-[9999] hidden md:block"
        animate={{ 
          x: mousePos.x - 16, 
          y: mousePos.y - 16,
          scale: selectedRider ? 2 : 1
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 250, mass: 0.5 }}
      />

      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <AnimatePresence mode="wait">
        {/* Shutter Transition Overlay */}
        <motion.div
          key={`shutter-${activeTab}`}
          variants={transitionVariants}
          initial="initial"
          animate="animate"
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[60] bg-brand-purple pointer-events-none"
        />

        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative pt-20"
        >
          {activeTab === 'home' && <Hero onApply={() => setActiveTab('apply')} />}
          {activeTab === 'riders' && <RidersGridComponent onSelectRider={setSelectedRider} />}
          {activeTab === 'about' && <AboutSection />}
          {activeTab === 'apply' && <ApplySection />}
          {activeTab === 'admin' && <AdminDashboard />}
          
          <Footer onNavigate={setActiveTab} />
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {selectedRider && (
          <RiderProfileModal 
            rider={selectedRider} 
            onClose={() => setSelectedRider(null)} 
          />
        )}
      </AnimatePresence>

      {/* Aesthetic Noise Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.03] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  );
}

