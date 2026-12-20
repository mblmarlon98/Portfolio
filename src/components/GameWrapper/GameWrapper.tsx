import React, { useEffect, useRef, useState } from 'react';

/** Browser games are optional, user-started media; never part of initial page load. */
export default function GameWrapper({folderName}: {folderName: string}) {
  const [playing, setPlaying] = useState(false);
  const [size, setSize] = useState({width: 960, height: 600});
  const [width, setWidth] = useState(0);
  const [fullscreenError, setFullscreenError] = useState('');
  const container = useRef<HTMLDivElement>(null);
  const iframe = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    if (!playing || !container.current) return;
    const observer = new ResizeObserver(entries => setWidth(entries[0].contentRect.width));
    observer.observe(container.current);
    return () => observer.disconnect();
  }, [playing]);
  const measure = () => {
    const canvas = iframe.current?.contentDocument?.querySelector('canvas');
    if (canvas?.width && canvas.height) setSize({width: canvas.width, height: canvas.height});
  };
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(measure, 1000);
    const stop = window.setTimeout(() => window.clearInterval(timer), 15000);
    return () => { window.clearInterval(timer); window.clearTimeout(stop); };
  }, [playing]);
  const fullscreen = async () => {
    try {
      if (!container.current?.requestFullscreen) throw new Error('unavailable');
      await container.current.requestFullscreen();
    } catch { setFullscreenError('Full screen is unavailable in this browser. You can play in the embedded view.'); }
  };
  const scale = width ? Math.min(width / size.width, 1) : 1;
  return <section className="mb-6">
    <h2>Browser demo</h2>
    <p>This demo may use keyboard controls and play sound. Start it when you’re ready.</p>
    <div className="flex flex-wrap gap-2 my-3">
      <button type="button" className="btn btn-white" onClick={() => setPlaying(!playing)}>{playing ? 'Stop demo' : 'Start demo'}</button>
      {playing && <button type="button" className="btn btn-black" onClick={fullscreen}>Full screen</button>}
    </div>
    {fullscreenError && <p role="status">{fullscreenError}</p>}
    {playing && <div ref={container} className="game-embed" style={{height: size.height * scale, aspectRatio: 'auto', position: 'relative'}}>
      <iframe ref={iframe} src={`${process.env.PUBLIC_URL}/games/${folderName}/index.html`} title={`${folderName} browser demo`} onLoad={measure} allowFullScreen style={{width: size.width, height: size.height, maxWidth: 'none', position: 'absolute', left: '50%', transform: `translateX(-50%) scale(${scale})`, transformOrigin: 'top center'}} />
    </div>}
  </section>;
}
