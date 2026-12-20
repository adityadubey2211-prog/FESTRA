import { HOW_IT_WORKS_STEPS } from '../data/festivalData';
import './HowItWorks.css';

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="steps">
      <div className="container">
        <div className="steps__header">
          <div className="eyebrow">How It Works</div>
          <h2 className="steps__title">Plan, monitor, and respond without losing the schedule.</h2>
        </div>

        <div className="steps__grid">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <div key={step.number} className="step-card">
              <span className="step-card__number">{step.number}</span>
              <h3 className="step-card__title">{step.title}</h3>
              <p className="step-card__subtitle">{step.subtitle}</p>
              <p className="step-card__description">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
