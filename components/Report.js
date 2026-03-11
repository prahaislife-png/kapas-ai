import Ring from './Ring';
import { riskMeta } from '../lib/farmData';

function MRow({ label, value, max, color, unit }) {
  return (
    <div className="kmet">
      <div className="kmet-l">{label}</div>
      <div className="kmet-bw"><div className="kmet-b" style={{ width: `${Math.min(100, value/max*100)}%`, background: color }} /></div>
      <div className="kmet-v">{value}{unit}</div>
    </div>
  );
}

export default function Report({ farmData: d, aiData: ai, riskScore, locName, coords, onBack, onHindi }) {
  const risk = riskMeta(riskScore);

  const handlePrint = () => {
    const s = document.createElement('style');
    s.id = 'print-rep';
    s.textContent = `@media print { body * { visibility:hidden; } #rep-print, #rep-print * { visibility:visible; } #rep-print { position:fixed; top:0; left:0; width:100%; background:white; } .knp { display:none !important; } }`;
    document.head.appendChild(s);
    window.print();
    setTimeout(() => document.head.removeChild(s), 1000);
  };

  const reportId = `KAP-${Date.now().toString(36).toUpperCase().slice(-8)}`;

  return (
    <div className="krep" id="rep-print">

      {/* Header */}
      <div className="krh">
        <div>
          <div className="krh-loc">{locName}</div>
          <div className="krh-meta">
            {coords?.lat.toFixed(5)}°N · {coords?.lng.toFixed(5)}°E<br />
            Satellite: {d.satDate}
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div className="krh-idl">Report ID</div>
          <div className="krh-id">{reportId}</div>
          <div className="krh-date">{new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}</div>
        </div>
      </div>

      {/* Score Hero */}
      <div className="ksh">
        <div className="ksbk">
          <div className="ksrw">
            <Ring score={riskScore} color={risk.color} />
            <div className="ksnw">
              <div className="ksbig" style={{ color: risk.color }}>{riskScore}</div>
              <div className="ksden">/100</div>
            </div>
          </div>
          <div className="kslbl" style={{ color: risk.color }}>{risk.label}</div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: 'Cormorant Garamond,serif', fontSize: 20, fontWeight: 600, marginBottom: 5 }}>{d.cropType}</div>
          <div style={{ fontSize: 13, color: '#5A4E36', lineHeight: 1.65 }}>{ai.seasonOutlook}</div>
          <div className="kchips">
            <div className="kchip">📐 {d.area} ha</div>
            <div className="kchip">💧 {d.irrigation}</div>
            <div className="kchip">🌡 {d.lst}°C</div>
            <div className="kchip">🌧 {d.r30}mm / 30d</div>
          </div>
        </div>
      </div>

      {/* Crop Health */}
      <div className="ksect">
        <div className="ksect-h">
          <div className="ksect-ic" style={{ background: 'rgba(61,107,53,.13)' }}>🌱</div>
          <div className="ksect-t">Crop Health & Vegetation</div>
        </div>
        <div className="ksect-b">
          <MRow label="NDVI"         value={d.ndvi} max={1}   color="#3D6B35" unit="" />
          <MRow label="EVI"          value={d.evi}  max={1}   color="#5A9450" unit="" />
          <MRow label="Water Index"  value={d.wi}   max={0.6} color="#2E5F8A" unit="" />
          <div style={{ marginTop: 14, marginBottom: 12 }}>
            <div style={{ fontSize: 10, color: '#8B7D5E', letterSpacing: 1.5, marginBottom: 10, fontWeight: 600, textTransform: 'uppercase' }}>Farm vs District Average (NDVI)</div>
            <div style={{ display: 'flex', gap: 4, alignItems: 'flex-end', marginBottom: 10 }}>
              {[[d.ndvi, risk.color, 'This Farm'], [d.davg, '#8B7D5E', 'District Avg']].map(([v, c, l]) => (
                <div key={l} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
                  <div style={{ width: '100%', height: `${v * 76}px`, background: c, borderRadius: '3px 3px 0 0', transition: 'height 1.2s' }} />
                  <div style={{ height: 1, background: '#DDD5BC', width: '100%' }} />
                  <div style={{ fontSize: 10, color: '#8B7D5E', textAlign: 'center', fontFamily: 'IBM Plex Mono,monospace' }}>{l}<br />{v}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="kai">{ai.cropSummary}</div>
          <div style={{ marginTop: 7, fontSize: 12, color: '#7A6A4A', fontStyle: 'italic' }}>{ai.comparisonNote}</div>
        </div>
      </div>

      {/* Water */}
      <div className="ksect">
        <div className="ksect-h">
          <div className="ksect-ic" style={{ background: 'rgba(46,95,138,.13)' }}>💧</div>
          <div className="ksect-t">Water & Weather Stress</div>
        </div>
        <div className="ksect-b">
          <MRow label="Soil Moisture"    value={d.sm}  max={60}  color="#2E5F8A" unit="%" />
          <MRow label="Rainfall (30 days)" value={d.r30} max={100} color="#4A87BC" unit="mm" />
          <MRow label="Rainfall (90 days)" value={d.r90} max={300} color="#2E5F8A" unit="mm" />
          <MRow label="Surface Temp"     value={d.lst} max={50}  color={d.lst > 38 ? '#8B3A2A' : '#C9A84C'} unit="°C" />
          <div style={{ marginTop: 12 }}><div className="kai">{ai.waterSummary}</div></div>
        </div>
      </div>

      {/* Flags */}
      <div className="ksect">
        <div className="ksect-h">
          <div className="ksect-ic" style={{ background: 'rgba(139,58,42,.1)' }}>🚩</div>
          <div className="ksect-t">Risk Flags</div>
        </div>
        <div className="ksect-b">
          <div className="kfl">
            {ai.flags.map((f, i) => {
              const lvl = ai.flagLevels[i] || 'amber';
              const cls = lvl === 'red' ? 'fr' : lvl === 'green' ? 'fg' : 'fa';
              return (
                <div key={i} className={`kf ${cls}`}>
                  <div className="kf-d" />
                  <div className="kf-t">{f}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Yield & Income */}
      <div className="ksect">
        <div className="ksect-h">
          <div className="ksect-ic" style={{ background: 'rgba(201,168,76,.14)' }}>📊</div>
          <div className="ksect-t">Yield, Financials & Land</div>
        </div>
        <div className="ksect-b">
          <div className="kng">
            {[[d.yld, 'qtl/ha', 'Yield Estimate'], [d.area, 'hectares', 'Farm Area'], [d.gw, 'm depth', 'Groundwater']].map(([v, u, l]) => (
              <div key={l} className="knb">
                <div className="knb-v">{v}</div>
                <div className="knb-u">{u}</div>
                <div className="knb-l">{l}</div>
              </div>
            ))}
          </div>
          <div className="kinc">
            <div className="kinc-l">Estimated Seasonal Income</div>
            <div className="kinc-v">{ai.incomeRange}</div>
            <div className="kinc-n">Based on yield estimate × mandi price range · {d.cropType}</div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="krfoot knp">
        <div className="krfoot-p">kapas.ai · Farm Intelligence for India</div>
        <div className="kfbtns">
          <button className="kfbtn-n" onClick={onBack}>← Back</button>
          <button className="kfbtn-hi" onClick={onHindi}>🇮🇳 हिंदी रिपोर्ट</button>
          <button className="kfbtn-d" onClick={handlePrint}>⬇ Download PDF</button>
        </div>
      </div>
    </div>
  );
}
