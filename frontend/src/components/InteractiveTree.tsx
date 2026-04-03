import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// --- TYPES & COLORS ---
type RootSection = 'Philosophy' | 'Science' | 'History' | 'Theology' | 'Anecdotes' | null;

const colors = {
  goldHeader: '#D4AF37',   
  goldGlow: '#E6D296',     
  goldTitle: '#D4AF37',    
  warmCream: '#FEFBF5',    
  pureWhite: '#FFFFFF',
  darkBark: '#5D4037',     
  sageGreen: '#728C69',
};

const InteractiveTree: React.FC = () => {
  const [activeSection, setActiveSection] = useState<RootSection>(null);

  const openSection = (section: RootSection) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveSection(section);
  };

  return (
    <div style={{ 
      width: '100vw', 
      minHeight: '100vh', 
      backgroundColor: colors.warmCream, 
      display: 'flex', 
      flexDirection: 'column', 
      overflowX: 'hidden',
      fontFamily: '"Cormorant Garamond", serif'
    }}>
      
      {/* --- 1. Gold Title Bar --- */}
      <header style={{ 
          width: '100%', padding: '30px 50px', 
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', 
          background: `linear-gradient(135deg, ${colors.goldHeader} 0%, ${colors.goldGlow} 50%, ${colors.goldHeader} 100%)`, 
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
          zIndex: 110
      }}>
          <h1 style={{ 
              fontFamily: '"Cinzel Decorative", cursive', 
              fontSize: '2.8rem', fontWeight: 600, margin: 0, 
              color: 'white',
              textShadow: '1px 1px 3px rgba(0,0,0,0.2)',
          }}>
              Paths to Christlike Character
          </h1>

          <div style={{ 
              color: 'white', width: '380px', textAlign: 'right',
              fontStyle: 'italic', fontSize: '1.1rem', lineHeight: '1.4',
              marginRight: '80px', 
              fontFamily: '"Playfair Display", serif',
          }}>
              “And they shall be called trees of righteousness, the planting of the Lord.” (Isa. 61:3)
          </div>
      </header>

      <div style={{ position: 'relative' }}>
        
        {/* --- FULL SCREEN SECTION PAGE --- */}
        <AnimatePresence mode="wait">
          {activeSection && (
            <motion.div
              key="section-page"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              style={{
                position: 'absolute', top: 0, left: 0, width: '100%', minHeight: '100vh',
                backgroundColor: colors.warmCream, zIndex: 100, padding: '60px 10%'
              }}
            >
              <button 
                onClick={() => setActiveSection(null)}
                style={{ 
                  marginBottom: '40px', background: 'none', border: 'none', 
                  color: colors.goldHeader, cursor: 'pointer', fontSize: '1.2rem',
                  display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 'bold',
                  fontFamily: 'serif'
                }}
              >
                ← Return to Tree
              </button>

              <h2 style={{ 
                fontSize: '4.5rem', color: colors.goldHeader, 
                borderBottom: `2px solid ${colors.goldHeader}33`, 
                paddingBottom: '20px', marginBottom: '30px',
                fontFamily: 'serif'
              }}>
                {activeSection === 'Anecdotes' ? 'Anecdotes / Archetypes' : activeSection}
              </h2>

              <div style={{ fontSize: '1.6rem', lineHeight: '1.8', color: colors.darkBark }}>
                <p>Welcome to the <strong>{activeSection}</strong> portal.</p>
                <div style={{ marginTop: '50px', padding: '30px', border: `1px dashed ${colors.goldHeader}66`, borderRadius: '15px', textAlign: 'center', color: '#888' }}>
                    Content for {activeSection} will load here.
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* --- MAIN LANDING --- */}
        <motion.div
          animate={{ opacity: activeSection ? 0 : 1, pointerEvents: activeSection ? 'none' : 'auto' }}
          transition={{ duration: 0.4 }}
        >
          <nav style={{ 
              width: '100%', padding: '15px 50px', 
              display: 'flex', justifyContent: 'flex-start', gap: '25px', 
              background: 'white', borderBottom: `1px solid ${colors.goldHeader}44`,
          }}>
              {['Home', 'Tab 1', 'Tab 2', 'Tab 3', 'Tab 4'].map((tab, idx) => (
                  <TabButton key={tab} label={tab} active={idx === 0} />
              ))}
          </nav>

          <section style={{ 
              position: 'relative', width: '100%', minHeight: '950px', 
              display: 'flex', justifyContent: 'center', alignItems: 'center',
              paddingBottom: '120px', paddingTop: '50px'
          }}>
              <motion.div
                animate={{ scale: 1.2 }}
                style={{ position: 'relative', width: '95%', maxWidth: '1200px' }}
              >
                <img src="/tree-roots.png" alt="Tree" style={{ width: '100%', height: 'auto' }} />

                {/* Hotspots Updated */}
                <RootHotspot label="Philosophy" top="64%" left="10%" onClick={() => openSection('Philosophy')} />
                <RootHotspot label="Science" top="64%" right="10%" onClick={() => openSection('Science')} />
                
                {/* Anecdotes Fix: Activated and opacity restored */}
                <RootHotspot label="Anecdotes / Archetypes" top="76%" left="16%" onClick={() => openSection('Anecdotes')} />
                
                <RootHotspot label="History" top="76%" right="16%" onClick={() => openSection('History')} />
                
                {/* Theology Fix: Centered horizontally using 50% left and -50% translateX */}
                <RootHotspot 
                  label="Theology" 
                  top="89%" 
                  left="50%" 
                  transform="translateX(-50%)" 
                  onClick={() => openSection('Theology')} 
                />
              </motion.div>
          </section>

          <main style={{ width: '100%' }}>
              <div style={{ 
                  width: '100%', padding: '60px 0', textAlign: 'center', 
                  color: colors.darkBark, fontSize: '2.2rem', fontWeight: 'bold', 
                  textDecoration: 'underline', backgroundColor: colors.pureWhite,
              }}>
                  TAPROOT: Jesus Christ—Exemplar and Enabler
              </div>
              <SplitSection title="Identity" labels={['Intellectual', 'Observer', 'Disciple']} imgSide="right" imgName="jesus-identity.jpg" />
              <SplitSection title="Level" labels={['Secular', 'Social', 'Spiritual']} imgSide="left" imgName="jesus-level.jpg" />
          </main>
        </motion.div>
      </div>
    </div>
  );
};

// --- Helper Components ---
const SplitSection = ({ title, labels, imgSide, imgName }: any) => {
    const isImgLeft = imgSide === 'left';
    return (
        <div style={{ display: 'flex', height: '600px', width: '100%', borderBottom: `1px solid ${colors.goldTitle}22` }}>
            <div style={{ flex: 1, order: isImgLeft ? 1 : 2 }}>
                <img src={`/${imgName}`} alt={title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ flex: 1, order: isImgLeft ? 2 : 1, backgroundColor: colors.pureWhite, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 10% ' }}>
                <h2 style={{ fontSize: '2.8rem', color: colors.goldTitle, marginBottom: '1.5rem' }}>{title}</h2>
                {labels.map((l: string) => (
                    <motion.button key={l} whileHover={{ x: 10, color: colors.goldTitle }} style={{ textAlign: 'left', padding: '15px 0', fontSize: '1.5rem', background: 'none', border: 'none', borderBottom: '1px solid #eee', cursor: 'pointer', fontFamily: 'serif', color: colors.darkBark }}>
                        {l} →
                    </motion.button>
                ))}
            </div>
        </div>
    );
};

const TabButton = ({ label, active }: any) => (
    <button style={{ padding: '10px 0', background: 'none', border: 'none', borderBottom: active ? `3px solid ${colors.goldTitle}` : '3px solid transparent', cursor: 'pointer', fontFamily: 'serif', fontSize: '1.1rem', color: active ? colors.goldTitle : colors.darkBark, fontWeight: active ? 'bold' : 'normal' }}>
        {label}
    </button>
);

const RootHotspot = ({ label, onClick, top, left, right, transform }: any) => (
  <motion.div
    onClick={onClick}
    whileHover={onClick ? { scale: 1.05, backgroundColor: '#fff' } : {}}
    style={{
      position: 'absolute', top, left, right, transform,
      cursor: onClick ? 'pointer' : 'default', padding: '12px 24px', 
      background: 'white', borderRadius: '50px', 
      border: `1px solid ${colors.sageGreen}44`,
      fontFamily: 'serif', fontWeight: 'bold', color: colors.darkBark, 
      boxShadow: '0 4px 15px rgba(0,0,0,0.1)', zIndex: 50,
      opacity: 1 // Anecdotes is now fully visible
    }}
  >
    {label}
  </motion.div>
);

export default InteractiveTree;