import { formData } from '../api';

const pulses = {
  Healthy: 'M0 20 H70 L80 8 L90 32 L100 20 H200',
  Degraded: 'M0 20 H30 L40 6 L50 34 L60 20 H110 L120 10 L130 30 L140 20 H200',
  Down: 'M0 20 L15 4 L30 36 L45 2 L60 38 L75 20 H200',
};

export default function Services({ services, run }) {
  const add = async (e) => {
    e.preventDefault();
    const form = e.target;
    if (await run('/services', 'POST', formData(form))) form.reset();
  };

  const rename = (s) => {
    const name = prompt('New name', s.name);
    if (name) run(`/services/${s._id}`, 'PUT', { name });
  };

  const remove = (s) => {
    if (confirm(`Delete ${s.name} and its history?`)) run(`/services/${s._id}`, 'DELETE');
  };

  return (
    <section>
      <h2>Services</h2>
      <form onSubmit={add}>
        <input name="name" placeholder="Service name" required />
        <input name="description" placeholder="Description" />
        <button>Add service</button>
      </form>
      <div className="cards">
        {services.map((s) => (
          <div key={s._id} className={`card ${s.health}`}>
            <b>{s.name}</b>
            <span>{s.health}</span>
            <svg viewBox="0 0 200 40" aria-hidden="true">
              <path d={pulses[s.health]} pathLength="100" />
            </svg>
            <small>{s.description || 'No description'}</small>
            <button onClick={() => rename(s)}>Edit</button>
            <button onClick={() => remove(s)}>Delete</button>
          </div>
        ))}
      </div>
    </section>
  );
}