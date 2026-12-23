import { formData } from '../api';

export default function Incidents({ services, incidents, run }) {
  const add = async (e) => {
    e.preventDefault();
    const form = e.target;
    if (await run('/incidents', 'POST', formData(form))) form.reset();
  };

  return (
    <section>
      <h2>Incidents</h2>
      <form onSubmit={add}>
        <select name="service" required>
          <option value="">Select service</option>
          {services.map((s) => <option key={s._id} value={s._id}>{s.name}</option>)}
        </select>
        <input name="title" placeholder="What broke?" required />
        <select name="severity">
          <option>low</option>
          <option>medium</option>
          <option>critical</option>
        </select>
        <button>Report</button>
      </form>
      {incidents.map((i) => (
        <p key={i._id}>
          <b>{i.title}</b> ({i.service?.name}, {i.severity}){' '}
          <select value={i.status} onChange={(e) => run(`/incidents/${i._id}`, 'PUT', { status: e.target.value })}>
            <option>open</option>
            <option>investigating</option>
            <option>resolved</option>
          </select>
          <br />
          Possible cause: {i.possibleCause ? `deployment ${i.possibleCause.version}` : 'none found'}
        </p>
      ))}
    </section>
  );
}