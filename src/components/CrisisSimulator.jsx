import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { CRISIS_SCENARIOS } from '../data/festivalData';
import './CrisisSimulator.css';

export default function CrisisSimulator() {
  const [selectedId, setSelectedId] = useState(CRISIS_SCENARIOS[0].id);
  const scenario =
    CRISIS_SCENARIOS.find((s) => s.id === selectedId) || CRISIS_SCENARIOS[0];

  return (
    <section id="simulator" className="simulator">
      <div className="container">
        <div className="simulator__header">
          <div className="eyebrow">Crisis Simulation Preview</div>
          <h2 className="simulator__title">See how the platform handles a disruption.</h2>
        </div>

        <div className="simulator__controls" role="tablist" aria-label="Crisis scenarios">
          {CRISIS_SCENARIOS.map((item) => {
            const active = item.id === selectedId;
            return (
              <button
                key={item.id}
                role="tab"
                aria-selected={active}
                className={`sim-btn ${active ? 'sim-btn--active' : ''}`}
                onClick={() => setSelectedId(item.id)}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={scenario.id}
            className="sim-panel"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <div className="sim-panel__left">
              <div className="sim-panel__meta">
                <span className="sim-severity">{scenario.severity}</span>
                <span className="sim-time">Recovery: {scenario.timeToRecover}</span>
              </div>

              <h3 className="sim-panel__title">{scenario.label}</h3>
              <p className="sim-panel__summary">{scenario.summary}</p>

              <span className="sim-section-label">Affected</span>
              <ul className="sim-affected">
                {scenario.affected.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="sim-panel__right">
              <span className="sim-section-label">Response Plan</span>
              <ul className="sim-actions">
                {scenario.actions.map((action) => (
                  <li key={action} className="sim-actions__item">
                    <CheckCircle2 size={16} className="sim-actions__icon" />
                    <span>{action}</span>
                  </li>
                ))}
              </ul>

              <div className="sim-metrics">
                <div>
                  <span className="sim-metric__value">{scenario.impact.eventsPreserved}</span>
                  <span className="sim-metric__label">Events Preserved</span>
                </div>
                <div>
                  <span className="sim-metric__value sim-metric__value--yellow">
                    {scenario.impact.budgetDelta}
                  </span>
                  <span className="sim-metric__label">Budget Impact</span>
                </div>
                <div>
                  <span className="sim-metric__value sim-metric__value--lime">
                    {scenario.impact.satisfaction}
                  </span>
                  <span className="sim-metric__label">Attendee Score</span>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
