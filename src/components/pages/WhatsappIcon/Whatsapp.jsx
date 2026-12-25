import { FaWhatsapp } from 'react-icons/fa';

const WhatsApp = () => {
  return (
    <a
      href="https://wa.me/917479572862"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ROOTCODEAI on WhatsApp"
      onClick={() => window.trackWhatsApp?.()}
      className="group fixed bottom-6 right-6 z-40 inline-flex h-12 w-12 items-center justify-center border border-[var(--rc-border)] bg-[var(--rc-ink)] text-white transition-colors hover:bg-[var(--rc-accent)] hover:border-[var(--rc-accent)]"
    >
      <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
    </a>
  );
};

export default WhatsApp;
