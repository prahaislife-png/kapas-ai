import Ring from './Ring';

export default function HindiReport({ farmData: d, aiData: ai, riskScore: score, locName, onClose }) {
  const scoreColor = score >= 70 ? '#3D6B35' : score >= 45 ? '#9B6B1A' : '#8B3A2A';
  const scoreBg    = score >= 70 ? '#E8F5E4' : score >= 45 ? '#FFF3DC' : '#FDECEA';
  const scoreEmoji = score >= 70 ? '😊' : score >= 45 ? '😐' : '😟';
  const halatColor = ai.khetKiHalat === 'अच्छी' ? '#3D6B35' : ai.khetKiHalat === 'ठीक-ठाक' ? '#9B6B1A' : '#8B3A2A';

  const healthPct = Math.round(d.ndvi * 100);
  const moistPct  = Math.round(d.sm / 60 * 100);

  const flagConfig = {
    red:   { bg: '#FDECEA', icon: '🔴', title: 'ध्यान दें',   color: '#8B3A2A' },
    amber: { bg: '#FFF8E1', icon: '🟡', title: 'सावधान रहें', color: '#9B6B1A' },
    green: { bg: '#E8F5E4', icon: '🟢', title: 'अच्छी बात',   color: '#3D6B35' },
  };

  const thisLeaves = Math.max(1, Math.round(d.ndvi * 10));
  const distLeaves = Math.max(1, Math.round(d.davg * 10));

  const handlePrint = () => {
    const s = document.createElement('style');
    s.id = 'print-override';
    s.textContent = `@media print { body * { visibility:hidden; } #hindi-print, #hindi-print * { visibility:visible; } #hindi-print { position:fixed; top:0; left:0; width:100%; background:white; } .no-print { display:none !important; } }`;
    document.head.appendChild(s);
    window.print();
    setTimeout(() => document.head.removeChild(s), 1000);
  };

  return (
    <div className="hm-bg" onClick={onClose}>
      <div className="hm" onClick={e => e.stopPropagation()}>
        <div className="hm-hdr no-print">
          <div className="hm-title">🌾 किसान रिपोर्ट — हिंदी में</div>
          <div className="hm-btns">
            <button className="hm-dl" onClick={handlePrint}>⬇ PDF डाउनलोड करें</button>
            <button className="hm-close" onClick={onClose}>✕</button>
          </div>
        </div>

        <div className="hm-body" id="hindi-print">
          <div className="hr">
            {/* Header */}
            <div className="hr-top">
              <div className="hr-brand">
                <span style={{ fontSize: 18 }}>🌾</span>
                <span className="hr-brand-n">KAPAS</span>
                <span className="hr-brand-s">FARM INTELLIGENCE</span>
              </div>
              <div className="hr-loc">{locName}</div>
              <div className="hr-date">{d.satDate} · उपग्रह डेटा से तैयार रिपोर्ट</div>
            </div>

            {/* Score */}
            <div className="hr-score">
              <div className="hr-circle" style={{ borderColor: scoreColor, background: scoreBg }}>
                <div className="hr-c-num" style={{ color: scoreColor }}>{score}</div>
                <div className="hr-c-sub" style={{ color: scoreColor }}>/100</div>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: halatColor, marginBottom: 4 }}>
                  खेत की हालत: <span style={{ fontSize: 18 }}>{scoreEmoji}</span> {ai.khetKiHalat}
                </div>
                <div style={{ fontSize: 13, color: '#3A3020', lineHeight: 1.65 }}>{ai.khetKiHalatMsg}</div>
                <div style={{ display: 'flex', gap: 4, marginTop: 12 }}>
                  {[
                    { emoji: '😟', label: 'चिंताजनक', active: score < 45 },
                    { emoji: '😐', label: 'ठीक-ठाक',  active: score >= 45 && score < 70 },
                    { emoji: '😊', label: 'अच्छी',     active: score >= 70 },
                  ].map(({ emoji, label, active }) => (
                    <div key={label} style={{ flex: 1, textAlign: 'center', padding: '6px 4px', borderRadius: 8, background: active ? scoreBg : 'rgba(0,0,0,.04)', border: `1.5px solid ${active ? scoreColor : 'transparent'}` }}>
                      <div style={{ fontSize: 20 }}>{emoji}</div>
                      <div style={{ fontSize: 10, fontWeight: active ? 700 : 400, color: active ? halatColor : '#8B7D5E', marginTop: 2 }}>{label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Crop */}
            <div className="hr-sec">
              <div className="hr-sec-t"><span>🌱</span> फसल की जानकारी</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
                {[
                  ['🌾', 'फसल', d.cropTypeHindi],
                  ['📐', 'खेत का आकार', `${d.area} हेक्टेयर`],
                  ['💧', 'सिंचाई', d.irrigation === 'Irrigated' ? 'सिंचित' : 'बारिश पर निर्भर'],
                ].map(([ic, l, v]) => (
                  <div key={l} style={{ padding: '8px 14px', background: '#F2EDE0', border: '1px solid #DDD5BC', borderRadius: 10 }}>
                    <div style={{ fontSize: 11, color: '#8B7D5E', fontWeight: 600 }}>{ic} {l}</div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: '#2A2418' }}>{v}</div>
                  </div>
                ))}
              </div>

              <div className="hr-bar-row">
                <div className="hr-bar-label">आपके खेत की हरियाली</div>
                <div className="hr-bar-track">
                  <div className="hr-bar-fill" style={{ width: `${healthPct}%`, background: scoreColor }}>{healthPct}%</div>
                  <div className="hr-bar-val">{d.ndvi}</div>
                </div>
              </div>
              <div className="hr-bar-row">
                <div className="hr-bar-label">इलाके का औसत</div>
                <div className="hr-bar-track">
                  <div className="hr-bar-fill" style={{ width: `${Math.round(d.davg * 100)}%`, background: '#8B7D5E' }}>{Math.round(d.davg * 100)}%</div>
                  <div className="hr-bar-val">{d.davg}</div>
                </div>
              </div>

              <div style={{ marginTop: 14, marginBottom: 10, fontSize: 13, fontWeight: 700, color: '#3A3020' }}>
                तुलना (🌿 = 10% हरियाली)
              </div>
              <div className="hr-cmp">
                <div className="hr-cmp-col">
                  <div className="hr-cmp-icons">{Array.from({ length: thisLeaves }, (_, i) => <span key={i} style={{ fontSize: 18 }}>🌿</span>)}</div>
                  <div style={{ height: 1, background: '#DDD5BC', width: '100%' }} />
                  <div className="hr-cmp-l">आपका खेत<br />{d.ndvi}</div>
                </div>
                <div style={{ width: 1, background: '#DDD5BC', margin: '0 4px' }} />
                <div className="hr-cmp-col">
                  <div className="hr-cmp-icons">{Array.from({ length: distLeaves }, (_, i) => <span key={i} style={{ fontSize: 18 }}>🌿</span>)}</div>
                  <div style={{ height: 1, background: '#DDD5BC', width: '100%' }} />
                  <div className="hr-cmp-l">इलाके का औसत<br />{d.davg}</div>
                </div>
              </div>

              <div style={{ marginTop: 12, padding: '12px 16px', background: 'rgba(201,168,76,.08)', borderLeft: '3px solid #C9A84C', borderRadius: '0 8px 8px 0', fontSize: 14, color: '#3A3020', lineHeight: 1.7 }}>
                {ai.cropStatusHindi}
              </div>
            </div>

            {/* Water */}
            <div className="hr-sec">
              <div className="hr-sec-t"><span>🌧️</span> पानी और मौसम</div>
              <div className="hr-w-grid">
                {[
                  ['💧', `${d.sm}`, '%',  'ज़मीन में नमी',          d.sm < 25 ? '#8B3A2A' : d.sm < 35 ? '#9B6B1A' : '#3D6B35'],
                  ['🌧️', `${d.r30}`, 'mm', '30 दिन की बारिश',      d.r30 < 20 ? '#8B3A2A' : d.r30 < 40 ? '#9B6B1A' : '#3D6B35'],
                  ['📅', `${d.r90}`, 'mm', '90 दिन की बारिश',      d.r90 < 80 ? '#8B3A2A' : '#3D6B35'],
                  ['🌡️', `${d.lst}`, '°C', 'ज़मीन का तापमान',     d.lst > 40 ? '#8B3A2A' : d.lst > 36 ? '#9B6B1A' : '#3D6B35'],
                ].map(([ic, val, unit, lbl, col]) => (
                  <div key={lbl} className="hr-w-box">
                    <div className="hr-w-icon">{ic}</div>
                    <div className="hr-w-val" style={{ color: col }}>{val}</div>
                    <div className="hr-w-unit">{unit}</div>
                    <div className="hr-w-lbl">{lbl}</div>
                  </div>
                ))}
              </div>
              <div className="hr-bar-row">
                <div className="hr-bar-label">ज़मीन में नमी का स्तर</div>
                <div className="hr-bar-track">
                  <div className="hr-bar-fill" style={{ width: `${moistPct}%`, background: d.sm < 25 ? '#8B3A2A' : d.sm < 35 ? '#9B6B1A' : '#3D6B35' }}>
                    {moistPct < 30 ? 'कम' : moistPct < 60 ? 'ठीक' : 'अच्छा'}
                  </div>
                </div>
              </div>
              <div style={{ padding: '12px 16px', background: 'rgba(201,168,76,.08)', borderLeft: '3px solid #C9A84C', borderRadius: '0 8px 8px 0', fontSize: 14, color: '#3A3020', lineHeight: 1.7 }}>
                {ai.waterStatusHindi}
              </div>
            </div>

            {/* Flags */}
            <div className="hr-sec">
              <div className="hr-sec-t"><span>📋</span> ज़रूरी बातें</div>
              {ai.flags.map((f, i) => {
                const cfg = flagConfig[ai.flagLevels[i]] || flagConfig.amber;
                return (
                  <div key={i} className="hr-flag" style={{ background: cfg.bg }}>
                    <div className="hr-flag-icon">{cfg.icon}</div>
                    <div>
                      <div className="hr-flag-t" style={{ color: cfg.color }}>{cfg.title}</div>
                      <div className="hr-flag-d">{f}</div>
                    </div>
                  </div>
                );
              })}
              <div style={{ marginTop: 12, padding: '12px 16px', background: '#F2EDE0', border: '1px solid #DDD5BC', borderRadius: 10, fontSize: 14, color: '#3A3020', lineHeight: 1.7 }}>
                <strong>मुख्य बात:</strong> {ai.mainSamasya}
              </div>
            </div>

            {/* Income */}
            <div className="hr-sec">
              <div className="hr-sec-t"><span>💰</span> अनुमानित कमाई</div>
              <div className="hr-income">
                <div className="hr-income-t">इस सीज़न की संभावित कमाई</div>
                <div className="hr-income-v">{ai.incomeHindi}</div>
                <div className="hr-income-n">उपग्रह से मिले उत्पादन डेटा और मंडी के मौजूदा भाव पर आधारित अनुमान।<br />वास्तविक कमाई मौसम और बाज़ार भाव पर निर्भर करेगी।</div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginTop: 12 }}>
                {[
                  ['🌾', d.yld,  'क्विंटल/हेक्टेयर', 'उत्पादन अनुमान'],
                  ['📐', d.area, 'हेक्टेयर',         'खेत का रकबा'],
                  ['🚰', d.gw,   'मीटर गहरा',        'भूजल स्तर'],
                ].map(([ic, v, u, l]) => (
                  <div key={l} style={{ textAlign: 'center', padding: '12px 8px', background: '#F2EDE0', border: '1px solid #DDD5BC', borderRadius: 10 }}>
                    <div style={{ fontSize: 22 }}>{ic}</div>
                    <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 24, fontWeight: 700, color: '#2A2418', lineHeight: 1.1, marginTop: 4 }}>{v}</div>
                    <div style={{ fontSize: 10, color: '#8B7D5E', marginTop: 2 }}>{u}</div>
                    <div style={{ fontSize: 11, fontWeight: 600, color: '#5A4E36', marginTop: 3 }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div className="hr-sec" style={{ borderBottom: 'none' }}>
              <div className="hr-summary">
                <div className="hr-summary-t"><span>📝</span> कुल सारांश</div>
                <div className="hr-summary-txt">{ai.khetKiHalatMsg}</div>
                <div style={{ marginTop: 12, padding: '10px 14px', background: 'rgba(201,168,76,.15)', borderRadius: 8, fontSize: 13, color: '#C9A84C', fontWeight: 600 }}>
                  मुख्य बात: {ai.mainSamasya}
                </div>
              </div>
            </div>

            <div className="hr-footer">
              kapas.ai · उपग्रह डेटा से तैयार रिपोर्ट · यह रिपोर्ट जानकारी के लिए है
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
