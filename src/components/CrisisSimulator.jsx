import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { createSimulation, getRecentSimulations, getScenarios } from '../lib/api';
import './CrisisSimulator.css';

export default function CrisisSimulator() {
  const [scenarios, setScenarios] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [recentSimulations, setRecentSimulations] = useState([]);
  const [loadError, setLoadError] = useState('');
  const [historyError, setHistoryError] = useState('');
  const [saveMessage, setSaveMessage] = useState('');
  const [saving, setSaving] = useState(false);
  const scenario = scenarios.find((item) => item.id === selectedId);

  useEffect(() => {
    let active = true;

    getScenarios()
      .then(({ items }) => {
        if (!active) return;
        setScenarios(items);
        setSelectedId(items[0]?.id ?? null);
      })
      .catch((error) => {
        if (active) setLoadError(`Could not load crisis scenarios: ${error.message}`);
      });

    getRecentSimulations()
      .then(({ items }) => {
        if (active) setRecentSimulations(items);
      })
      .catch((error) => {
        if (active) setHistoryError(`Could not load simulation history: ${error.message}`);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleScenarioSelect = async (scenarioId) => {
    setSelectedId(scenarioId);
    setSaving(true);
    setSaveMessage('Saving simulation…');

    try {
      const simulation = await createSimulation(scenarioId);
      setRecentSimulations((current) =>
        [simulation, ...current.filter((item) => item.id !== simulation.id)].slice(0, 5)
      );
      setHistoryError('');
      setSaveMessage(`Simulation saved for ${simulation.scenario_label}.`);
    } catch (error) {
      setSaveMessage(`Could not save simulation: ${error.message}`);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section id="simulator" className="simulator">
      <div className="container">
        <div className="simulator__header">
          <div className="eyebrow">Crisis Simulation Preview</div>
          <h2 className="simulator__title">See how the platform handles a disruption.</h2>
        </div>

        <div className="simulator__controls" role="group" aria-label="Crisis scenarios">
          {scenarios.map((item) => {
            const active = item.id === selectedId;
            return (
              <button
                key={item.id}
                aria-pressed={active}
                className={`sim-btn ${active ? 'sim-btn--active' : ''}`}
                disabled={saving}
                onClick={() => handleScenarioSelect(item.id)}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {loadError && <p className="simulator__message simulator__message--error">{loadError}</p>}
        {!loadError && scenarios.length === 0 && (
          <p className="simulator__message" role="status">Loading crisis scenarios…</p>
        )}

        {scenario && (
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
        )}

        {(saveMessage || historyError) && (
          <p
            className={`simulator__message ${historyError ? 'simulator__message--error' : ''}`}
            role="status"
          >
            {saveMessage || historyError}
          </p>
        )}
        {recentSimulations.length > 0 && (
          <p className="simulator__history">
            Recent simulation: {recentSimulations[0].scenario_label} ·{' '}
            {new Date(recentSimulations[0].created_at).toLocaleString()}
          </p>
        )}
      </div>
    </section>
  );
}
