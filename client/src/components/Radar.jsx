import { useState } from 'react';

export default function Radar({ services, deployments, incidents }) {
  const [selectedId, setSelectedId] = useState(null);
  const selected = services.find((s) => s._id === selectedId);
  const latest = deployments.find((d) => d.service?._id === selectedId);
  const active = incidents.filter((i) => i.service?._id === selectedId && i.status !== 'resolved');

  return (
    <div className="radar">
      <svg viewBox="0 0 600 440">
        {[60, 120, 180].map((r) => <circle key={r} className="ring" cx="300" cy="210" r={r} />)}
        <path className="sweep" d="M300 210 L300 30 A180 180 0 0 1 427 83 Z" />
        <circle className="core" cx="300" cy="210" r="9" />

        {services.map((s, index) => {
          // spread services evenly around the circle, alternating two distances
          const angle = (index / services.length) * 2 * Math.PI - Math.PI / 2;
          const distance = index % 2 ? 165 : 110;
          const x = 300 + distance * Math.cos(angle);
          const y = 210 + distance * Math.sin(angle);
          return (
            <g key={s._id} className={`blip ${s.health}`} tabIndex="0" role="button"
              onClick={() => setSelectedId(s._id)}
              onKeyDown={(e) => e.key === 'Enter' && setSelectedId(s._id)}>
              <circle className="wave" cx={x} cy={y} r="14" />
              <circle className="dot" cx={x} cy={y} r={selectedId === s._id ? 18 : 13} />
              <text x={x} y={y + 36}>{s.name}</text>
            </g>
          );
        })}
      </svg>

      <aside>
        {selected ? (
          <>
            <h2>{selected.name}</h2>
            <b className={selected.health}>{selected.health}</b>
            <h3>Latest deployment</h3>
            <div>{latest ? `${latest.version} on ${latest.environment} (${latest.status})` : 'None yet'}</div>
            <h3>Active incidents</h3>
            {active.length ? active.map((i) => <div key={i._id}>{i.title} ({i.severity})</div>) : <div>None</div>}
          </>
        ) : (
          <div>{services.length ? 'Click a blip to inspect a service.' : 'Add a service to see it on the radar.'}</div>
        )}
      </aside>
    </div>
  );
}