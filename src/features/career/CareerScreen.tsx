import { useRef } from 'react';
import { useNavigate } from 'react-router';
import { ScreenHeading } from '../../components/ScreenHeading';
import { Icon } from '../../components/Icon';
import { career } from '../../data/career';
import { isNavigationKey, useScreenFocus } from '../../hooks/useScreenFocus';

export function CareerScreen() {
  const root = useRef<HTMLElement>(null);
  const navigate = useNavigate();
  useScreenFocus(root);
  return <section className="info-screen screen-enter" ref={root} tabIndex={-1} onKeyDown={(event) => { if (isNavigationKey(event) && event.key === 'Escape') { event.preventDefault(); navigate('/modes'); } }}>
    <ScreenHeading index="04" eyebrow="CAREER" title="Experience archive" description="실무에서의 경험을 차근차근 정리하고 있습니다." />
    <div className="info-layout"><div className="identity-panel career-panel"><div className="identity-icon"><Icon name="briefcase" size={78} /></div><span className="eyebrow">EXPERIENCE / 01</span><h2>{career.title}</h2><p>{career.subtitle}</p><span className="category-tag">공개 범위 확인 중</span></div><div className="info-copy"><span className="eyebrow">WORK IN PROGRESS</span><h2>경험을 기록하기 전에,<br />공개 범위를 확인합니다.</h2><p>{career.description}</p><div className="career-note"><span className="mini-cross">+</span><p>{career.note}</p></div><p className="unavailable-note">{career.pending}</p><button className="outline-button" onClick={() => navigate('/projects')}>개인 · 팀 프로젝트 보기 <Icon name="arrow" size={18} /></button></div></div>
  </section>;
}
