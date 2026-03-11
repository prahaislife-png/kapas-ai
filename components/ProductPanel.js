import { useState } from 'react';
import Ring from './Ring';
import HindiReport from './HindiReport';
import { SAMPLE_DATA, riskMeta } from '../lib/farmData';

function MRow({ label, value, max, color, unit }) {
  return (
    <div className="kmet">
      <div className="kmet-l">{label}</div>
      <div className="kmet-bw"><div className="kmet-b" style={{ width: `${Math.min(100, value/max*100)}%`, background: color }} /></div>
      <div className="kmet-v">{value}{unit}</div>
    </div>
  );
}

function SampleEnglish({ onClose }) {
  const d = SAMPLE_DATA;
  const risk = riskMeta(d.score);
  const flagStyles = {
    red:   ['rgba(139,58,42,.1)', '#8B3A2A', '#6A2A1A'],
    amber: ['rgba(155,107,26,.1)', '#9B6B1A', '#7A520A'],
    green: ['rgba(61,107,53,.1)', '#3D6B35', '#2A5A25'],
  };
  const handlePrint = () => {
    const s = document.createElement('style');
    s.id = 'print-eng';
    s.textContent = `@media print { body * { visibility:hidden; } #eng-print, #eng-print * { visibility:visible; } #eng-print { position:fixed; top:0; left:0; width:100%; background:white; } .no-print { display:none !important; } }`;
    document.head.appendChild(s); window.print();
    setTimeout(() => document.head.removeChild(s), 1000);
  };
  return (
    <div style={{ position:'fixed',inset:0,background:'rgba(0,0,0,.72)',zIndex:9999,display:'flex',alignItems:'center',justifyContent:'center',padding:16 }} onClick={onClose}>
      <div style={{ background:'#FAF7F0',borderRadius:14,width:'100%',maxWidth:660,maxHeight:'90vh',overflow:'hidden',display:'flex',flexDirection:'column',boxShadow:'0 32px 96px rgba(0,0,0,.6)' }} onClick={e=>e.stopPropagation()}>
        <div style={{ padding:'13px 20px',background:'#16130E',display:'flex',justifyContent:'space-between',alignItems:'center' }} className="no-print">
          <div style={{ fontFamily:'Cormorant Garamond,serif',fontSize:16,color:'#C9A84C',fontWeight:600 }}>Sample Report — English</div>
          <div style={{ display:'flex',gap:8 }}>
            <button onClick={handlePrint} style={{ padding:'7px 16px',background:'#C9A84C',border:'none',borderRadius:6,color:'#16130E',fontSize:12,fontFamily:'DM Sans',fontWeight:700,cursor:'pointer' }}>⬇ Download PDF</button>
            <button onClick={onClose} style={{ padding:'7px 12px',background:'transparent',border:'1px solid #3D3720',borderRadius:6,color:'#8B7D4E',fontSize:13,cursor:'pointer' }}>✕</button>
          </div>
        </div>
        <div style={{ overflow:'auto',flex:1 }} id="eng-print">
          <div style={{ background:'#16130E',padding:'20px 28px 16px',borderBottom:'3px solid #C9A84C',display:'flex',justifyContent:'space-between' }}>
            <div>
              <div style={{ display:'flex',alignItems:'center',gap:8,marginBottom:8 }}>
                <span style={{ fontSize:15 }}>🌾</span>
                <span style={{ fontFamily:'Cormorant Garamond,serif',fontSize:17,fontWeight:600,letterSpacing:2,color:'#C9A84C' }}>KAPAS</span>
                <span style={{ fontSize:9,color:'#8B7D4E',letterSpacing:2 }}>FARM INTELLIGENCE</span>
              </div>
              <div style={{ fontFamily:'Cormorant Garamond,serif',fontSize:18,fontWeight:600,color:'#C9A84C' }}>{d.locName}</div>
              <div style={{ fontFamily:'IBM Plex Mono,monospace',fontSize:10,color:'#8B7D4E',marginTop:4,lineHeight:1.7 }}>Satellite: {d.satDate}</div>
            </div>
            <div style={{ textAlign:'right' }}>
              <div style={{ fontSize:9,color:'#8B7D4E',letterSpacing:2 }}>REPORT ID</div>
              <div style={{ fontFamily:'IBM Plex Mono,monospace',fontSize:12,color:'#C9A84C',marginTop:2 }}>{d.reportId}</div>
              <div style={{ fontSize:10,color:'#8B7D4E',marginTop:3 }}>08 June 2025</div>
              <div style={{ marginTop:8,padding:'3px 10px',background:'rgba(155,107,26,.2)',border:'1px solid rgba(155,107,26,.4)',borderRadius:4,display:'inline-block',fontSize:10,color:'#C9A84C',letterSpacing:1 }}>SAMPLE</div>
            </div>
          </div>
          <div style={{ padding:'18px 28px',display:'flex',gap:18,alignItems:'center',borderBottom:'1px solid #DDD5BC' }}>
            <div style={{ flexShrink:0,display:'flex',flexDirection:'column',alignItems:'center' }}>
              <div style={{ position:'relative',width:88,height:88 }}>
                <Ring score={d.score} color={risk.color} size={88} />
                <div style={{ position:'absolute',inset:0,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center' }}>
                  <div style={{ fontFamily:'Cormorant Garamond,serif',fontSize:28,fontWeight:600,color:risk.color,lineHeight:1 }}>{d.score}</div>
                  <div style={{ fontSize:10,color:'#8B7D5E',fontFamily:'IBM Plex Mono,monospace' }}>/100</div>
                </div>
              </div>
              <div style={{ marginTop:6,fontSize:9,letterSpacing:1.5,fontWeight:700,color:risk.color,textTransform:'uppercase' }}>{risk.label}</div>
            </div>
            <div style={{ flex:1 }}>
              <div style={{ fontFamily:'Cormorant Garamond,serif',fontSize:18,fontWeight:600,marginBottom:4,color:'#2A2418' }}>{d.cropType}</div>
              <div style={{ fontSize:13,color:'#5A4E36',lineHeight:1.6 }}>{d.seasonOutlook}</div>
              <div style={{ display:'flex',flexWrap:'wrap',gap:5,marginTop:10 }}>
                {[`📐 ${d.area} ha`,`💧 ${d.irrigation}`,`🌡 ${d.lst}°C`,`🌧 ${d.r30}mm`].map(c=>(
                  <div key={c} style={{ padding:'3px 10px',background:'rgba(28,26,20,.06)',border:'1px solid #DDD5BC',borderRadius:20,fontSize:11,color:'#4A3E26' }}>{c}</div>
                ))}
              </div>
            </div>
          </div>
          {[
            { title:'Crop Health', icon:'🌱', body:<div><MRow label="NDVI" value={d.ndvi} max={1} color="#3D6B35" unit=""/><MRow label="EVI" value={d.evi} max={1} color="#5A9450" unit=""/><MRow label="Water Index" value={d.wi} max={0.6} color="#2E5F8A" unit=""/><div style={{ marginTop:10,padding:'11px 15px',background:'rgba(28,26,20,.05)',borderLeft:'3px solid #C9A84C',borderRadius:'0 6px 6px 0',fontFamily:'Cormorant Garamond,serif',fontStyle:'italic',fontSize:14.5,color:'#3A3020',lineHeight:1.65 }}>{d.cropSummary}</div><div style={{ marginTop:7,fontSize:12,color:'#7A6A4A',fontStyle:'italic' }}>{d.comparisonNote}</div></div> },
            { title:'Water & Weather', icon:'💧', body:<div><MRow label="Soil Moisture" value={d.sm} max={60} color="#2E5F8A" unit="%"/><MRow label="Rainfall 30d" value={d.r30} max={100} color="#4A87BC" unit="mm"/><MRow label="Rainfall 90d" value={d.r90} max={300} color="#2E5F8A" unit="mm"/><MRow label="Surface Temp" value={d.lst} max={50} color="#C9A84C" unit="°C"/><div style={{ marginTop:10,padding:'11px 15px',background:'rgba(28,26,20,.05)',borderLeft:'3px solid #C9A84C',borderRadius:'0 6px 6px 0',fontFamily:'Cormorant Garamond,serif',fontStyle:'italic',fontSize:14.5,color:'#3A3020',lineHeight:1.65 }}>{d.waterSummary}</div></div> },
            { title:'Risk Flags', icon:'🚩', body:<div style={{ display:'flex',flexDirection:'column',gap:8 }}>{d.flags.map((f,i)=>{ const[bg,dot,txt]=flagStyles[d.flagLevels[i]]; return(<div key={i} style={{ display:'flex',alignItems:'flex-start',gap:10,padding:'10px 14px',background:bg,borderRadius:8 }}><div style={{ width:8,height:8,borderRadius:'50%',background:dot,marginTop:4,flexShrink:0 }}/><div style={{ fontSize:13,fontWeight:500,color:txt,lineHeight:1.4 }}>{f}</div></div>);})}</div> },
            { title:'Yield & Income', icon:'📊', body:<div><div style={{ display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:10,marginBottom:12 }}>{[[d.yld,'qtl/ha','Yield'],[d.area,'ha','Area'],[d.gw,'m','Groundwater']].map(([v,u,l])=>(<div key={l} style={{ padding:'12px 14px',background:'rgba(28,26,20,.05)',border:'1px solid #DDD5BC',borderRadius:8 }}><div style={{ fontFamily:'Cormorant Garamond,serif',fontSize:24,fontWeight:600,color:'#2A2418',lineHeight:1 }}>{v}</div><div style={{ fontSize:11,color:'#8B7D5E',fontFamily:'IBM Plex Mono,monospace' }}>{u}</div><div style={{ fontSize:10,color:'#8B7D5E',textTransform:'uppercase',letterSpacing:1,marginTop:4,fontWeight:600 }}>{l}</div></div>))}</div><div style={{ padding:'14px 18px',background:'rgba(201,168,76,.1)',border:'1px solid rgba(201,168,76,.35)',borderRadius:10 }}><div style={{ fontSize:10,color:'#8B6A20',letterSpacing:1.5,fontWeight:600,marginBottom:4,textTransform:'uppercase' }}>Estimated Seasonal Income</div><div style={{ fontFamily:'Cormorant Garamond,serif',fontSize:22,fontWeight:600,color:'#5A3A0A' }}>{d.incomeRange}</div></div></div> },
          ].map(({title,icon,body})=>(
            <div key={title} style={{ borderBottom:'1px solid #DDD5BC' }}>
              <div style={{ padding:'13px 28px 11px',display:'flex',alignItems:'center',gap:10 }}>
                <div style={{ width:26,height:26,borderRadius:6,background:'rgba(28,26,20,.07)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:13 }}>{icon}</div>
                <div style={{ fontSize:10.5,letterSpacing:2,textTransform:'uppercase',fontWeight:600,color:'#7A6A4A' }}>{title}</div>
              </div>
              <div style={{ padding:'0 28px 18px' }}>{body}</div>
            </div>
          ))}
          <div style={{ padding:'12px 28px',background:'rgba(28,26,20,.04)',borderTop:'1px solid #DDD5BC',fontFamily:'IBM Plex Mono,monospace',fontSize:10,color:'#A89F85' }}>
            Sample report for demonstration. · kapas.ai
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProductPanel({ onStartAnalysis }) {
  const [tab, setTab] = useState('report');
  const [showEng, setShowEng]   = useState(false);
  const [showHindi, setShowHindi] = useState(false);

  return (
    <div className="kprod">
      {showEng   && <SampleEnglish onClose={() => setShowEng(false)} />}
      {showHindi && <HindiReport farmData={SAMPLE_DATA} aiData={SAMPLE_DATA} riskScore={SAMPLE_DATA.score} locName={SAMPLE_DATA.locName} onClose={() => setShowHindi(false)} />}

      <div className="kp-hero">
        <div className="kp-eyebrow">India's Farm Risk Intelligence Platform</div>
        <div className="kp-title">Know what's happening<br />on every farm. <em>In 30 seconds.</em></div>
        <div className="kp-sub">Kapas.ai uses satellite imagery and AI to generate structured farm intelligence reports — helping banks, NBFCs and insurers across India make faster, more confident decisions on agricultural credit and insurance.</div>
        <div className="kp-acts">
          <button className="kp-bp" onClick={onStartAnalysis}>Try It — Pin a Farm →</button>
          <button className="kp-bo" onClick={() => setShowEng(true)}>View Sample Report</button>
        </div>
      </div>

      <div className="kp-stats">
        {[['10m','Satellite Resolution'],['22+','Parameters Per Farm'],['30s','Report Generation'],['6','Crop Seasons History']].map(([n,l]) => (
          <div key={l} className="kp-st"><div className="kp-stn">{n}</div><div className="kp-stl">{l}</div></div>
        ))}
      </div>

      <div className="ktabs">
        {[['report',"What's in the Report"],['about','About Us']].map(([id,lbl]) => (
          <div key={id} className={`ktab ${tab===id?'on':''}`} onClick={() => setTab(id)}>{lbl}</div>
        ))}
      </div>

      {tab === 'report' && (
        <div>
          <div className="kp-sec">
            <div className="kp-stitle">6 Sections in Every Report</div>
            <div className="kp-cards">
              {[
                ['📐','Farm Identity & Verification','GPS-confirmed location, satellite-detected farm area, crop type, irrigation classification, and last satellite capture date.'],
                ['🎯','Composite Risk Score','A 0–100 score from vegetation health, soil moisture, rainfall, and temperature — one consistent signal for any farm in India.'],
                ['🌱','Crop Health Analysis','NDVI, EVI, and Water Index from the latest satellite pass plus 30-day trend, compared to district average.'],
                ['💧','Water & Weather Stress','Soil moisture, 30-day and 90-day rainfall, land surface temperature. Flags drought risk and heat stress.'],
                ['🚩','Risk Flags','Up to 3 colour-coded flags in plain English — red, amber, green — written for a non-technical reader.'],
                ['📊','Yield & Income Estimate','Estimated yield crossed with current mandi price range for a seasonal income estimate in rupees.'],
              ].map(([i,t,d]) => (
                <div key={t} className="kp-card"><div className="kp-card-i">{i}</div><div className="kp-card-t">{t}</div><div className="kp-card-d">{d}</div></div>
              ))}
            </div>
          </div>

          <div style={{ margin:'0 28px',padding:'16px 20px',background:'linear-gradient(135deg,rgba(201,168,76,.09),rgba(201,168,76,.03))',border:'1px solid rgba(201,168,76,.3)',borderRadius:12 }}>
            <div style={{ display:'flex',alignItems:'center',gap:8,marginBottom:8 }}>
              <span style={{ fontSize:18 }}>🇮🇳</span>
              <span style={{ fontFamily:'Cormorant Garamond,serif',fontSize:16,fontWeight:600,color:'#2A2418' }}>Two Versions of Every Report</span>
            </div>
            <div style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:10 }}>
              <div style={{ padding:'12px 14px',background:'white',border:'1px solid #DDD5BC',borderRadius:8 }}>
                <div style={{ fontSize:12,fontWeight:700,color:'#2A2418',marginBottom:4 }}>English — For Lenders</div>
                <div style={{ fontSize:12,color:'#6B5E3E',lineHeight:1.5 }}>Professional risk language for bank officers, credit analysts, and insurance teams.</div>
              </div>
              <div style={{ padding:'12px 14px',background:'#FFF9ED',border:'1px solid rgba(201,168,76,.3)',borderRadius:8 }}>
                <div style={{ fontFamily:'Noto Sans Devanagari,sans-serif',fontSize:12,fontWeight:700,color:'#5A3A0A',marginBottom:4 }}>हिंदी — किसानों के लिए</div>
                <div style={{ fontFamily:'Noto Sans Devanagari,sans-serif',fontSize:12,color:'#6B5E3E',lineHeight:1.5 }}>सरल भाषा, बड़े अक्षर, चित्र — हर किसान समझ सके।</div>
              </div>
            </div>
          </div>

          <div className="kp-sample" style={{ marginTop: 0, borderTop: 'none', borderRadius: '0 0 12px 12px', margin: '0 28px 28px' }}>
            <div className="kp-sprev">
              <div className="kp-sprev-h"><div style={{ width:20,height:3,background:'#C9A84C',borderRadius:1 }}/></div>
              <div className="kp-sprev-b">
                {[['#C9A84C','100%'],['#DDD5BC','80%'],['#DDD5BC','90%'],['#DDD5BC','60%'],['rgba(201,168,76,.3)','100%'],['#DDD5BC','75%']].map(([bg,w],i) => (
                  <div key={i} className="kp-sprev-l" style={{ background:bg,width:w }} />
                ))}
              </div>
            </div>
            <div className="kp-si">
              <div className="kp-st2">Download Sample Reports</div>
              <div className="kp-sd">See exactly what a bank officer and a farmer each receive — same farm data, two formats.</div>
              <div style={{ display:'flex',gap:8,flexWrap:'wrap' }}>
                <button className="kp-dlbtn" onClick={() => setShowEng(true)}>⬇ English Report</button>
                <button className="kp-dlbtn-hi" onClick={() => setShowHindi(true)}>⬇ हिंदी रिपोर्ट</button>
              </div>
            </div>
          </div>

          <div className="kp-sec">
            <div className="kp-stitle">Built for Agricultural Finance</div>
            {[
              ['🏦','Cooperative Banks & DCCBs','Replace costly field visits with a 30-second satellite report at KCC loan appraisal. Flag high-risk applications before disbursement.'],
              ['📋','NBFCs & Agri-Lenders','Screen loan files at scale. Run portfolio monitoring across thousands of farms — catch stress before NPA.'],
              ['🛡️','Crop Insurance Companies','Verify crop damage claims with satellite evidence. Compare pre- and post-event NDVI to validate or dispute claims quickly.'],
              ['🌾','Input Companies & Agri-Fintech','Identify high-potential farming areas. Score villages and districts by performance before launching credit or input programs.'],
            ].map(([icon,title,desc]) => (
              <div key={title} style={{ display:'flex',gap:14,padding:'14px 0',borderBottom:'1px solid var(--pbr)' }}>
                <div style={{ width:36,height:36,background:'rgba(28,26,20,.07)',border:'1px solid var(--pbr)',borderRadius:8,display:'flex',alignItems:'center',justifyContent:'center',fontSize:17,flexShrink:0 }}>{icon}</div>
                <div>
                  <div style={{ fontFamily:'Cormorant Garamond,serif',fontSize:16,fontWeight:600,color:'#2A2418',marginBottom:4 }}>{title}</div>
                  <div style={{ fontSize:12.5,color:'#6B5E3E',lineHeight:1.6 }}>{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'about' && (
        <div className="kp-about">
          <div className="kp-about-t">Our Story</div>
          <div className="kp-about-p">Kapas.ai was built by people who grew up in districts where farmers are still assessed by field officers walking through standing crops with a clipboard. Where a ₹2 lakh crop loan application takes three weeks to approve — and half the time, the officer never even visits the farm.</div>
          <div className="kp-about-q">"140 million farmers in India. Fewer than 40% have ever received formal credit. The problem isn't risk — it's the absence of reliable data."</div>
          <div className="kp-about-p">We're building the data layer that India's agricultural finance system is missing. Satellite imagery has been monitoring India's farms for decades. We combine that with AI to produce structured, bank-ready intelligence in 30 seconds — for any farm, anywhere in India, at a fraction of the cost of a field visit.</div>
          <div className="kp-about-p">Our background is in enterprise risk management and due diligence. We understand what a credit officer actually needs to make a decision, and that's what we put in the report. No complex dashboards. No training required. A one-page report with a score, flags, and plain-English observations.</div>
          <div className="kp-about-p">We also generate a parallel Hindi version of every report — written in simple language for farmers themselves, so they understand what the satellite sees on their land.</div>
          <div className="kp-about-p" style={{ fontWeight:500,color:'#3A3020' }}>We're currently in early-stage pilots with cooperative banks and regional NBFCs. If you're a lender, insurer, or investor who wants to see this on your loan book — we'd like to talk.</div>
          <div className="kp-chips">
            {[['🌾','Focus','Agricultural Credit Risk'],['🇮🇳','Coverage','All India'],['✉️','Contact','hello@kapas.ai']].map(([ic,l,v]) => (
              <div key={l} className="kp-chip">{ic} <strong>{l}</strong> — {v}</div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
