import { useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { Artwork } from '../../components/Artwork';
import { Icon } from '../../components/Icon';
import { projects } from '../../data/projects';
import { isNavigationKey, useScreenFocus } from '../../hooks/useScreenFocus';

const modes = [
  { title: 'PROJECTS', number: '01', label: '개인 · 팀 프로젝트', description: '게임과 XR 프로젝트의 구현 주제를 탐색합니다.', path: '/projects' },
  { title: 'CAREER', number: '02', label: '실무 경험', description: '공개 범위를 확인하며 실무 경험을 정리합니다.', path: '/career' },
  { title: 'PROFILE', number: '03', label: '소개 · 기술', description: '개발의 관심 분야와 프로필 준비 상태를 확인합니다.', path: '/profile' },
];
export function ModeSelect() {
  const [selected, setSelected] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const initial = useRef<HTMLButtonElement>(null);
  const navigate = useNavigate();
  useScreenFocus(initial);
  return <section className="mode-screen screen-enter" onKeyDown={(event) => {
    if (!isNavigationKey(event)) return;
    if (event.key === 'Escape') { event.preventDefault(); navigate('/'); }
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) {
      event.preventDefault();
      const next = (selected + (['ArrowRight', 'ArrowDown'].includes(event.key) ? 1 : -1) + modes.length) % modes.length;
      setSelected(next); refs.current[next]?.focus();
    }
    if (event.key === 'Enter' && event.repeat) event.preventDefault();
  }}>
    <div className="screen-heading"><div><div className="eyebrow"><span>02</span> / MODE SELECT</div><h1>Choose your mode<span className="heading-dot">.</span></h1><p>어떤 이야기를 먼저 살펴볼까요?</p></div><span className="edition-label">EXPLORE THE PORTFOLIO</span></div>
    <div className="mode-cards">
      {modes.map((mode, index) => <button key={mode.title} ref={(node) => { refs.current[index] = node; if (index === 0) initial.current = node; }} className={'mode-card ' + (selected === index ? 'is-selected' : '')} onPointerEnter={(event) => { if (event.pointerType === 'mouse') setSelected(index); }} onFocus={() => setSelected(index)} onClick={() => navigate(mode.path)} tabIndex={selected === index ? 0 : -1}>
        <div className="mode-card-top"><span>{mode.number} / MODE</span><span>{index === 0 ? String(projects.length).padStart(2, '0') + ' PROJECTS' : 'PREVIEW'}</span></div>
        <div className="mode-visual">{index === 0 ? <Artwork kind="dimension" /> : <div className={'mode-symbol mode-symbol--' + index}><Icon name={index === 1 ? 'briefcase' : 'user'} size={78} /><span>{index === 1 ? 'EXPERIENCE ARCHIVE' : 'DEVELOPER IDENTITY'}</span></div>}</div>
        <div className="mode-card-copy"><p>{mode.label}</p><h2>{mode.title}</h2><div className="mode-card-line"><span>{selected === index ? '● SELECTED' : 'SELECT MODE'}</span><Icon name="arrow" /></div></div>
      </button>)}
    </div>
    <div className="mode-selection"><span className="eyebrow">SELECTED / <strong>{modes[selected].title}</strong></span><p>{modes[selected].description}</p><span className="desktop-hint">방향키로 선택하고 Enter로 시작하세요 <Icon name="arrow" size={18} /></span></div>
  </section>;
}
