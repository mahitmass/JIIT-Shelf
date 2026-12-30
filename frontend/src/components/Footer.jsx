import { useState, useEffect, useRef } from "react";
import { Github, ChevronDown } from "lucide-react";

const Footer = () => {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <footer id="footer">
      <p className="footer-text">
        Crafted with
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className="footer-heart" fill="currentColor">
          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 
          2 5.42 4.42 3 7.5 3c1.74 0 3.41 0.81 4.5 2.09
          C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 
          22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
        </svg>
        for{" "}JIITians
      </p>
      <div className="footer-github-wrapper" ref={dropdownRef}>
        <button
          type="button"
          className="footer-github-btn"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
        >
          <Github className="icon-dim" />
          <span>GitHub Repos</span>
          <ChevronDown
            size={14}
            className={`chevron-icon ${open ? "rotate" : ""}`}
          />
        </button>

        {open && (
          <div className="footer-github-menu">
            <a
              href="https://github.com/SaatvikChauhan/JIIT-Shelf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
            >
              Original
            </a>
            <a
              href="https://github.com/mahitmass/JIIT-Shelf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
            >
              ECE Sem 3
            </a>
          </div>
        )}
      </div>
    </footer>
  );
};

export default Footer;
