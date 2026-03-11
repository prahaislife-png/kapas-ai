import { useEffect, useRef, useState, useCallback } from 'react';

export default function MapPanel({ onLocationSelect, onGenerate, phase, locName, coords }) {
  const mapRef  = useRef(null);
  const mapInst = useRef(null);
  const markerRef = useRef(null);
  const [ready, setReady]   = useState(false);
  const [searchQ, setSearchQ] = useState('');
  const [suggestions, setSuggestions] = useState([]);

  // Load Leaflet CSS + JS dynamically (SSR safe)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css';
    document.head.appendChild(css);
    const js = document.createElement('script');
    js.src = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js';
    js.onload = () => setReady(true);
    document.head.appendChild(js);
    return () => {};
  }, []);

  const placePin = useCallback((lat, lng, name) => {
    if (!mapInst.current) return;
    const L = window.L;
    if (markerRef.current) mapInst.current.removeLayer(markerRef.current);
    const icon = L.divIcon({
      html: `<div style="width:18px;height:18px;background:#C9A84C;border:2.5px solid #fff;border-radius:50% 50% 50% 0;transform:rotate(-45deg);box-shadow:0 2px 12px rgba(0,0,0,.5)"></div>`,
      iconSize: [18, 18], iconAnchor: [9, 18], className: '',
    });
    markerRef.current = L.marker([lat, lng], { icon }).addTo(mapInst.current);
    onLocationSelect(lat, lng, name || `${lat.toFixed(4)}°N, ${lng.toFixed(4)}°E`);
  }, [onLocationSelect]);

  // Init map
  useEffect(() => {
    if (!ready || !mapRef.current || mapInst.current) return;
    const L = window.L;
    const map = L.map(mapRef.current, { zoomControl: false }).setView([20.5937, 78.9629], 5);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(map);
    L.control.zoom({ position: 'bottomright' }).addTo(map);
    map.on('click', e => {
      const { lat, lng } = e.latlng;
      placePin(lat, lng, `${lat.toFixed(4)}°N, ${lng.toFixed(4)}°E`);
      fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`)
        .then(r => r.json())
        .then(d => {
          const n    = d.address?.village || d.address?.hamlet || d.address?.town || d.address?.city || '';
          const dist = d.address?.state_district || d.address?.county || '';
          const st   = d.address?.state || '';
          if (n) onLocationSelect(lat, lng, [n, dist, st].filter(Boolean).join(', '));
        }).catch(() => {});
    });
    mapInst.current = map;
  }, [ready, placePin, onLocationSelect]);

  // Search suggestions
  useEffect(() => {
    if (searchQ.length < 3) { setSuggestions([]); return; }
    const t = setTimeout(async () => {
      try {
        const r = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(searchQ + ' India')}&format=json&limit=5&countrycodes=in`);
        setSuggestions(await r.json());
      } catch { setSuggestions([]); }
    }, 380);
    return () => clearTimeout(t);
  }, [searchQ]);

  const pickSuggestion = item => {
    const lat = parseFloat(item.lat), lng = parseFloat(item.lon);
    const name = item.display_name.split(',').slice(0, 3).join(',').trim();
    placePin(lat, lng, name);
    mapInst.current?.flyTo([lat, lng], 12);
    setSuggestions([]); setSearchQ('');
  };

  const handleGPS = () => {
    navigator.geolocation?.getCurrentPosition(pos => {
      const { latitude: lat, longitude: lng } = pos.coords;
      placePin(lat, lng, 'Your GPS Location');
      mapInst.current?.flyTo([lat, lng], 13);
    });
  };

  return (
    <div className="kl">
      {/* Search */}
      <div className="ksb">
        <div className="ksw">
          <input
            className="ksi"
            value={searchQ}
            onChange={e => setSearchQ(e.target.value)}
            placeholder="🔍  Search any village, district or city in India..."
          />
          <button className="ksbtn" onClick={handleGPS} title="Use my GPS location">📍</button>
        </div>
        {suggestions.length > 0 && (
          <div className="ksdrop">
            {suggestions.map((s, i) => (
              <div key={i} className="ksdi" onClick={() => pickSuggestion(s)}>
                📍 {s.display_name.split(',').slice(0, 3).join(',')}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Map */}
      <div className="km">
        <div ref={mapRef} />
        {!coords && <div className="kmhint">Click any farm location anywhere in India</div>}
      </div>

      {/* Location bar */}
      <div className="klb">
        {coords ? (
          <>
            <div className="klbi">
              <div className="klbn">{locName}</div>
              <div className="klbc">{coords.lat.toFixed(5)}°N · {coords.lng.toFixed(5)}°E</div>
            </div>
            <button className="kgbtn" onClick={onGenerate} disabled={phase === 'scanning'}>
              {phase === 'scanning' ? 'Scanning…' : 'Generate Report →'}
            </button>
          </>
        ) : (
          <div style={{ flex: 1, fontSize: 12, color: 'var(--straw)', textAlign: 'center' }}>
            Pin a farm anywhere in India to generate a report
          </div>
        )}
      </div>
    </div>
  );
}
