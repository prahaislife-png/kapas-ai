import Head from 'next/head';
import dynamic from 'next/dynamic';
import { useState, useCallback } from 'react';
import ProductPanel from '../components/ProductPanel';
import Report from '../components/Report';
import HindiReport from '../components/HindiReport';
import { simFarmData, calcRisk } from '../lib/farmData';

// MapPanel must be client-only (Leaflet uses `window`)
const MapPanel = dynamic(() => import('../components/MapPanel'), { ssr: false });

const SCAN_MSGS = [
  'Acquiring satellite pass...',
  'Computing NDVI & crop indices...',
  'Analysing soil moisture layers...',
  'Processing rainfall & climate data...',
  'Running AI risk assessment...',
];

export default function Home() {
  const [phase, setPhase]       = useState('product'); // product | scanning | report
  const [coords, setCoords]     = useState(null);
  const [locName, setLocName]   = useState('');
  const [farmData, setFarmData] = useState(null);
  const [aiData, setAiData]     = useState(null);
  const [riskScore, setRiskScore] = useState(null);
  const [scanMsg, setScanMsg]   = useState('');
  const [error, setError]       = useState('');
  const [showHindi, setShowHindi] = useState(false);
  const [activeNav, setActiveNav] = useState('product');

  const handleLocationSelect = useCallback((lat, lng, name) => {
    setCoords({ lat, lng });
    setLocName(name);
  }, []);

  const handleGenerate = async () => {
    if (!coords) return;
    setPhase('scanning');
    setError('');

    let i = 0;
    setScanMsg(SCAN_MSGS[0]);
    const iv = setInterval(() => {
      i++;
      if (i < SCAN_MSGS.length) setScanMsg(SCAN_MSGS[i]);
    }, 1100);

    try {
      const fd = simFarmData(coords.lat, coords.lng);
      const score = calcRisk(fd);

      // Small delay so the animation is visible
      await new Promise(r => setTimeout(r, 1400));

      // Call our own API route (Claude key stays server-side)
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ farmData: fd, locName, score }),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.detail || 'API error');
      }

      const ai = await res.json();
      clearInterval(iv);
      setFarmData(fd);
      setRiskScore(score);
      setAiData(ai);
      setPhase('report');
    } catch (err) {
      clearInterval(iv);
      console.error(err);
      setError(`Analysis failed: ${err.message}`);
      setPhase('product');
    }
  };

  return (
    <>
      <Head>
        <title>Kapas.ai — Farm Intelligence</title>
      </Head>

      <div className="kr">
        {/* Hindi modal */}
        {showHindi && farmData && aiData && (
          <HindiReport
            farmData={farmData}
            aiData={aiData}
            riskScore={riskScore}
            locName={locName}
            onClose={() => setShowHindi(false)}
          />
        )}

        {/* Header */}
        <header className="kh">
          <div className="kh-l">
            <div className="kh-mark">🌾</div>
            <div>
              <div className="kh-brand">KAPAS</div>
              <div className="kh-tag">Farm Intelligence</div>
            </div>
          </div>
          <nav className="kh-nav">
            <button
              className={`khnb ${phase === 'product' ? 'on' : ''}`}
              onClick={() => { if (phase !== 'scanning') { setPhase('product'); setActiveNav('product'); } }}
            >
              Platform
            </button>
            {phase === 'report' && (
              <button className="khnb on">Live Report</button>
            )}
          </nav>
          <button className="kh-cta" onClick={() => { if (phase !== 'scanning') setPhase('product'); }}>
            Try Free →
          </button>
        </header>

        {/* Body */}
        <div className="kb">
          {/* LEFT: Map */}
          <MapPanel
            onLocationSelect={handleLocationSelect}
            onGenerate={handleGenerate}
            phase={phase}
            locName={locName}
            coords={coords}
          />

          {/* RIGHT: Content */}
          <div className="kright">
            {error && <div className="kerr">{error}</div>}
            <div className="krs">

              {phase === 'product' && (
                <ProductPanel onStartAnalysis={() => {}} />
              )}

              {phase === 'scanning' && (
                <div className="ksc">
                  <div className="ksc-orbit">
                    <div className="ksc-ring ksc-r1" />
                    <div className="ksc-ring ksc-r2" />
                    <div className="ksc-ring ksc-r3" />
                    <div className="ksc-core">🛰️</div>
                  </div>
                  <div>
                    <div className="ksc-t">Scanning {locName}</div>
                    <div className="ksc-m" style={{ marginTop: 8 }}>{scanMsg}</div>
                  </div>
                  <div className="ksc-bw"><div className="ksc-b" /></div>
                </div>
              )}

              {phase === 'report' && farmData && aiData && (
                <Report
                  farmData={farmData}
                  aiData={aiData}
                  riskScore={riskScore}
                  locName={locName}
                  coords={coords}
                  onBack={() => setPhase('product')}
                  onHindi={() => setShowHindi(true)}
                />
              )}

            </div>
          </div>
        </div>
      </div>
    </>
  );
}
