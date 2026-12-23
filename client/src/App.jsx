import { useCallback, useEffect, useState } from 'react';
import { api } from './api';
import Auth from './components/Auth';
import Services from './components/Services';
import Deployments from './components/Deployments';
import Incidents from './components/Incidents';
import Radar from './components/Radar';

export default function App() {
  const [user, setUser] = useState(localStorage.getItem('name'));
  const [data, setData] = useState({ services: [], deployments: [], incidents: [] });
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      const [services, deployments, incidents] = await Promise.all(
        ['/services', '/deployments', '/incidents'].map((p) => api(p))
      );
      setData({ services, deployments, incidents });
    } catch (e) {
      setError(e.message);
    }
  }, []);

  useEffect(() => {
    if (user) load();
  }, [user, load]);

  const run = async (path, method, body) => {
    setError('');
    try {
      await api(path, method, body);
      await load();
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    }
  };

  if (!user) return <Auth onLogin={setUser} />;

  const logout = () => {
    localStorage.clear();
    setUser(null);
  };

  const open = data.incidents.filter((i) => i.status !== 'resolved').length;
  const down = data.services.filter((s) => s.health === 'Down').length;
  const slow = data.services.filter((s) => s.health === 'Degraded').length;
  const mood = down ? 'bad' : slow ? 'warn' : 'good';
  const headline = down
    ? `${down} service${down > 1 ? 's' : ''} down`
    : slow
      ? `${slow} service${slow > 1 ? 's' : ''} degraded`
      : data.services.length ? 'All systems healthy' : 'Add your first service';

  return (
    <main>
      <h1>DeployTrack</h1>
      <p>Hi {user} <button onClick={logout}>Logout</button></p>

      <div className={`hero ${mood}`}>
        <span className="orb" />
        <div>
          <strong>{headline}</strong>
          <span>
            {data.services.length} services, {data.deployments.length} deployments, {open} active incidents
          </span>
        </div>
      </div>
      <Radar services={data.services} deployments={data.deployments} incidents={data.incidents} />
      {error && <p className="error">{error}</p>}

      <Services services={data.services} run={run} />
      <Deployments services={data.services} deployments={data.deployments} run={run} />
      <Incidents services={data.services} incidents={data.incidents} run={run} />
    </main>
  );
}