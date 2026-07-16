import Waves from '../components/Waves';

interface Props {
  active: boolean;
  loaded: boolean;
  leaving: boolean;
}

export default function SplashScreen({ active, loaded, leaving }: Props) {
  const cls = [
    'screen blue-screen',
    active ? 'active' : '',
    loaded ? 'loaded' : '',
    leaving ? 'leaving' : '',
  ].filter(Boolean).join(' ');

  return (
    <div id="splashScreen" className={cls} aria-hidden={!active}>
      <div className="center-content">
        <div className="brand">
          <div className="brand-icon" aria-hidden="true"><span /></div>
          <div className="brand-copy">
            <h1>نماء</h1>
            <p>شريكك في التخطيط المالي الذكي</p>
          </div>
        </div>
      </div>
      <Waves dark />
    </div>
  );
}
