import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span className="footer__logo">THE CRISIS MANAGER</span>

        <div className="footer__links">
          <a href="#home">Home</a>
          <a href="#overview">Events</a>
          <a href="#how-it-works">Operations</a>
          <a href="#simulator">Simulator</a>
        </div>

        <span className="footer__copy">© {new Date().getFullYear()} The Crisis Manager</span>
      </div>
    </footer>
  );
}
