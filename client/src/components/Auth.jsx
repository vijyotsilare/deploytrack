import { useState } from 'react';
import { api, formData } from '../api';

export default function Auth({ onLogin }) {
  const [isSignup, setIsSignup] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      const { token, name } = await api(`/auth/${isSignup ? 'signup' : 'login'}`, 'POST', formData(e.target));
      localStorage.setItem('token', token);
      localStorage.setItem('name', name);
      onLogin(name);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  const toggle = () => {
    setIsSignup(!isSignup);
    setError('');
  };

  return (
    <div className="login">
      <div className="pitch">
        <h1>Something broke. <br />What changed?</h1>
        <p>DeployTrack keeps your services, releases and incidents in one place, so your team can spot the likely cause faster.</p>
        <ul>
          <li className="Healthy">v1.2.0 deployed to production</li>
          <li className="Down">Payments start failing</li>
          <li className="warn">Possible cause: v1.2.0</li>
        </ul>
        <small>Example of how an incident is traced</small>
      </div>

      <div className="box">
        <h2>{isSignup ? 'Join your team' : 'Welcome back'}</h2>
        <form onSubmit={submit}>
          {isSignup && <input name="name" placeholder="Your name" required />}
          <input name="email" type="email" placeholder="Email" required />
          <input name="password" type="password" placeholder="Password (6+ characters)" minLength="6" required />
          <button disabled={busy}>
            {busy ? 'Please wait…' : isSignup ? 'Create account' : 'Log in'}
          </button>
        </form>
        {error && <p className="error">{error}</p>}
        <button type="button" className="link" onClick={toggle}>
          {isSignup ? 'Already have an account? Log in' : 'New here? Create an account'}
        </button>
      </div>
    </div>
  );
}