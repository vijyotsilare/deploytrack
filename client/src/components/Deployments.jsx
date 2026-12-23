import { formData } from '../api';

export default function Deployments({ services, deployments, run }) {
  const add = async (e) => {
    e.preventDefault();
    const form = e.target;
    if (await run('/deployments', 'POST', formData(form))) form.reset();
  };

  return (
    <section>
      <h2>Deployments</h2>
      <form onSubmit={add}>
        <select name="service" required>
          <option value="">Select service</option>
          {services.map((s) => <option key={s._id} value={s._id}>{s.name}</option>)}
        </select>
        <input name="version" placeholder="Version, e.g. v1.0.0" required />
        <select name="environment">
          <option>production</option>
          <option>staging</option>
        </select>
        <select name="status">
          <option>success</option>
          <option>failed</option>
          <option>rolled_back</option>
        </select>
        <button>Log</button>
      </form>
      {deployments.map((d) => (
        <p key={d._id}>
          {d.service?.name} {d.version} | {d.environment} | {d.status} | {new Date(d.deployedAt).toLocaleString()}
        </p>
      ))}
    </section>
  );
}