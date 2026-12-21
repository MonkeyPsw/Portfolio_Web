import { Link } from 'react-router';
import { Icon } from './Icon';

export function ScreenHeading({ index, eyebrow, title, description }: { index: string; eyebrow: string; title: string; description: string }) {
  return <div className="screen-heading">
    <div><div className="eyebrow"><span>{index}</span> / {eyebrow}</div><h1>{title}<span className="heading-dot">.</span></h1><p>{description}</p></div>
    <Link to="/modes" className="text-link back-link"><Icon name="back" size={16} /> MODE SELECT</Link>
  </div>;
}
