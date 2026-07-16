export default function Waves({ dark = true }: { dark?: boolean }) {
  return (
    <svg
      className={`waves ${dark ? 'dark-waves' : 'light-waves'}`}
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M0,192 C240,280 480,130 720,192 C960,254 1200,110 1440,192 L1440,320 L0,320 Z" opacity="0.4" />
      <path d="M0,224 C300,160 600,290 900,224 C1050,191 1260,260 1440,224 L1440,320 L0,320 Z" opacity="0.3" />
      <path d="M0,256 C360,200 720,310 1080,256 C1260,229 1350,280 1440,256 L1440,320 L0,320 Z" opacity="0.2" />
    </svg>
  );
}
