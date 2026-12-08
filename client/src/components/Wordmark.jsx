import { Link } from 'react-router-dom';

export default function Wordmark({ to = '/' }) {
  return <Link className="ua-brand" to={to} aria-label="Unalone home"><span aria-hidden="true">✳</span>unalone</Link>;
}
