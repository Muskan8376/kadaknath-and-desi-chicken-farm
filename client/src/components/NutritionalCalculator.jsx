import React, { useState } from 'react';
import { Calculator, ArrowRight, Dumbbell, HeartPulse, Activity } from 'lucide-react';

export const NutritionalCalculator = ({ onAddToCart }) => {
  const [goal, setGoal] = useState('muscle');
  const [people, setPeople] = useState(2);
  const [mealFrequency, setMealFrequency] = useState(2); // meals per week

  const goalsConfig = {
    muscle: {
      name: 'Gym & Lean Muscle Building',
      desc: 'Maximizes natural protein intake without unhealthy saturated fat.',
      icon: <Dumbbell size={20} color="#059669" />,
      eggsPerPersonWeekly: 8,
      meatPerPersonKg: 0.6,
      proteinPerServing: '38g pure protein per 150g serving',
    },
    recovery: {
      name: 'Post-Viral Recovery & Immunity Boost',
      desc: 'Melanin, 18 amino acids & iron restore depleted energy and white blood cells.',
      icon: <Activity size={20} color="#d97706" />,
      eggsPerPersonWeekly: 6,
      meatPerPersonKg: 0.5,
      proteinPerServing: 'Rich in iron (24.3mg) and natural antioxidants',
    },
    heart: {
      name: 'Heart Health & Low Cholesterol',
      desc: 'Under 1% cholesterol ensures zero cardiovascular strain compared to white broiler.',
      icon: <HeartPulse size={20} color="#dc2626" />,
      eggsPerPersonWeekly: 4,
      meatPerPersonKg: 0.4,
      proteinPerServing: '0.73% lipids with high cardioprotective linoleic acid',
    },
  };

  const currentGoal = goalsConfig[goal];
  const totalEggs = people * currentGoal.eggsPerPersonWeekly;
  const totalMeatKg = (people * currentGoal.meatPerPersonKg * (mealFrequency / 2)).toFixed(1);
  const estimatedCost = Math.round(totalMeatKg * 890 + (totalEggs / 15) * 350);

  const handleAddBundle = () => {
    onAddToCart({
      _id: `bundle-${goal}`,
      name: `Custom Nutrition Plan (${currentGoal.name})`,
      category: 'Nutrition Bundle',
      price: estimatedCost,
      unit: `weekly pack for ${people} person(s)`,
      image: '/images/kadaknath-rooster.jpg',
      shortDesc: `${totalMeatKg}kg Kadaknath Dressed Meat + ${totalEggs} Kadaknath Eggs`,
      benefits: [currentGoal.proteinPerServing, 'Delivered fresh in eco-insulated box weekly'],
    });
  };

  return (
    <section id="nutrition" style={{
      padding: '80px 0',
      backgroundColor: '#ffffff',
    }}>
      <div className="container">
        <div className="section-header">
          <div className="section-subtitle">
            <Calculator size={16} color="#059669" />
            <span>INTERACTIVE HEALTH PLANNER</span>
          </div>
          <h2 className="section-title">Kadaknath Nutritional Calculator</h2>
          <p className="section-description">
            Plan your weekly intake of pure Kadaknath black meat and farm eggs tailored to your body's wellness requirements.
          </p>
        </div>

        <div style={{
          background: 'linear-gradient(135deg, #0b1511 0%, #10241b 100%)',
          borderRadius: 'var(--radius-xl)',
          padding: '40px',
          color: '#ffffff',
          boxShadow: 'var(--shadow-lg)',
          border: '1px solid rgba(16, 185, 129, 0.2)',
          display: 'grid',
          gridTemplateColumns: '1.1fr 0.9fr',
          gap: '40px',
          alignItems: 'center',
        }} className="calc-container">
          
          {/* Controls */}
          <div>
            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', fontSize: '0.88rem', fontWeight: 700, color: '#a7f3d0', marginBottom: '12px', textTransform: 'uppercase' }}>
                1. Select Your Health Goal:
              </label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {Object.keys(goalsConfig).map((key) => {
                  const g = goalsConfig[key];
                  const active = goal === key;
                  return (
                    <button
                      key={key}
                      onClick={() => setGoal(key)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '12px 18px',
                        borderRadius: '12px',
                        border: active ? '2px solid #34d399' : '1px solid rgba(255, 255, 255, 0.1)',
                        background: active ? 'rgba(16, 185, 129, 0.15)' : 'rgba(255, 255, 255, 0.04)',
                        color: '#ffffff',
                        textAlign: 'left',
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <div style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '8px',
                        background: 'rgba(255,255,255,0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}>
                        {g.icon}
                      </div>
                      <div>
                        <div style={{ fontSize: '0.95rem', fontWeight: 700, color: active ? '#fcd34d' : '#ffffff' }}>
                          {g.name}
                        </div>
                        <div style={{ fontSize: '0.78rem', color: '#9ca3af' }}>{g.desc}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* People & Meals sliders */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: '#a7f3d0', fontWeight: 600, marginBottom: '8px' }}>
                  Family / People: <strong>{people}</strong>
                </label>
                <input
                  type="range"
                  min="1"
                  max="8"
                  value={people}
                  onChange={(e) => setPeople(Number(e.target.value))}
                  style={{ width: '100%', accentColor: '#10b981' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.85rem', color: '#a7f3d0', fontWeight: 600, marginBottom: '8px' }}>
                  Chicken Meals / Week: <strong>{mealFrequency}</strong>
                </label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={mealFrequency}
                  onChange={(e) => setMealFrequency(Number(e.target.value))}
                  style={{ width: '100%', accentColor: '#10b981' }}
                />
              </div>
            </div>
          </div>

          {/* Results Summary Box */}
          <div style={{
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1.5px solid rgba(52, 211, 153, 0.3)',
            borderRadius: 'var(--radius-lg)',
            padding: '28px',
            backdropFilter: 'blur(10px)',
          }}>
            <span style={{
              display: 'inline-block',
              background: '#f59e0b',
              color: '#111827',
              fontWeight: 800,
              fontSize: '0.75rem',
              padding: '3px 12px',
              borderRadius: 'var(--radius-full)',
              marginBottom: '12px',
            }}>
              RECOMMENDED WEEKLY BUNDLE
            </span>

            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: '#ffffff', marginBottom: '8px' }}>
              {currentGoal.name}
            </h3>
            <p style={{ fontSize: '0.82rem', color: '#a7f3d0', marginBottom: '20px' }}>
              {currentGoal.proteinPerServing}
            </p>

            {/* Numbers */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '20px' }}>
              <div style={resultStatBox}>
                <span style={{ fontSize: '0.75rem', color: '#9ca3af' }}>Weekly Kadaknath Meat</span>
                <span style={{ fontSize: '1.6rem', fontWeight: 800, color: '#34d399' }}>{totalMeatKg} kg</span>
                <span style={{ fontSize: '0.72rem', color: '#6ee7b7' }}>Clean & Dressed</span>
              </div>

              <div style={resultStatBox}>
                <span style={{ fontSize: '0.75rem', color: '#9ca3af' }}>Weekly Kadaknath Eggs</span>
                <span style={{ fontSize: '1.6rem', fontWeight: 800, color: '#fcd34d' }}>{totalEggs} eggs</span>
                <span style={{ fontSize: '0.72rem', color: '#fde68a' }}>Farm gathered</span>
              </div>
            </div>

            {/* Estimated Price */}
            <div style={{
              borderTop: '1px solid rgba(255,255,255,0.1)',
              paddingTop: '16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              marginBottom: '20px',
            }}>
              <span style={{ fontSize: '0.9rem', color: '#cbd5e1' }}>Est. Weekly Farm Cost:</span>
              <span style={{ fontSize: '1.5rem', fontWeight: 800, color: '#ffffff' }}>₹{estimatedCost}</span>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button
                onClick={handleAddBundle}
                className="btn btn-accent"
                style={{ width: '100%' }}
              >
                <span>Add This Weekly Plan to Cart</span>
                <ArrowRight size={16} />
              </button>

              <a
                href={`https://wa.me/919773757129?text=Hello%20Kadaknath%20Farm%20Gurugram,%20I%20used%20your%20calculator%20and%20want%20to%20order%20the%20${encodeURIComponent(currentGoal.name)}%20weekly%20bundle%20(${totalMeatKg}kg%20meat%20+%20${totalEggs}%20eggs).`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-whatsapp"
                style={{ width: '100%' }}
              >
                <span>Direct WhatsApp Subscription</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .calc-container {
            grid-template-columns: 1fr !important;
            padding: 24px !important;
          }
        }
      `}</style>
    </section>
  );
};

const resultStatBox = {
  background: 'rgba(255, 255, 255, 0.06)',
  borderRadius: '12px',
  padding: '14px',
  display: 'flex',
  flexDirection: 'column',
  gap: '2px',
};
