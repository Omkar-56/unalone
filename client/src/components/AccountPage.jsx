import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Eye, EyeOff, Globe2, Loader2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Wordmark from './Wordmark';

export default function AccountPage({ joining = false }) {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);
  const [password, setPassword] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true);
    setError('');
    const result = joining
      ? await register({ name: fields.name, email: fields.email, password })
      : await login(fields.email, password);
    if (result.success) navigate('/home', { replace: true });
    else {
      setError(result.error);
      setBusy(false);
    }
  }

  const strength = password.length < 6 ? 1 : password.length < 10 ? 2 : 3;
  return <div className="ua-interior account-page">
    <header className="account-nav"><Wordmark/><Link to={joining ? '/login' : '/register'}>{joining ? 'Sign in' : 'Create account'} <ArrowUpRight size={16}/></Link></header>
    <main className="account-layout">
      <div className={'club-pass' + (joining ? ' club-pass-join' : '')} aria-hidden="true">
        <div className="pass-sheen"><Globe2 strokeWidth={1.3}/></div>
        <div className="pass-lettering">IRL<br/><i>CLUB.</i></div>
        <div className="pass-stub"><span>unalone</span><b/></div>
      </div>
      <section className="account-form">
        <h1>{joining ? 'Join the club.' : 'Welcome back.'}</h1>
        <p>{joining ? 'Create an account to find your next meetup.' : 'Sign in to see your plans and find people nearby.'}</p>
        <form onSubmit={submit} onChange={()=>setError('')}>
          {joining && <label>Full name<input name="name" autoComplete="name" placeholder="Your name" required/></label>}
          <label>Email address<input name="email" type="email" autoComplete="email" placeholder="name@example.com" required/></label>
          <label htmlFor="account-password">Password</label>
          <div className="account-password"><input id="account-password" name="password" type={visible ? 'text' : 'password'} value={password} onChange={event=>setPassword(event.target.value)} autoComplete={joining ? 'new-password' : 'current-password'} required/>
            <button type="button" aria-label={visible ? 'Hide password' : 'Show password'} onClick={()=>setVisible(!visible)}>{visible ? <EyeOff size={18}/> : <Eye size={18}/>}</button>
          </div>
          {joining && password && <div className="pass-strength"><meter min="0" max="3" value={strength} aria-label="Password strength"/>{['','Weak','Fair','Strong'][strength]}</div>}
          {joining && <label className="account-agree"><input type="checkbox" checked={agreed} onChange={event=>setAgreed(event.target.checked)} required/>I agree to the Terms of Service and Privacy Policy.</label>}
          {error && <p role="alert" className="account-error">{error}</p>}
          <button className="ua-primary" disabled={busy || (joining && !agreed)}>{busy ? <Loader2 size={18} className="animate-spin"/> : null}{busy ? (joining ? 'Creating account…' : 'Signing in…') : (joining ? 'Create account' : 'Sign in')}<ArrowUpRight size={18}/></button>
        </form>
      </section>
    </main>
  </div>;
}
