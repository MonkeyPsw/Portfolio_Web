import { useRef } from 'react';
import { Link, useNavigate } from 'react-router';
import { Artwork } from '../../components/Artwork';
import { Icon } from '../../components/Icon';
import { isNavigationKey, useScreenFocus } from '../../hooks/useScreenFocus';

export function TitleScreen() {
  const enter = useRef<HTMLButtonElement>(null);
  const navigate = useNavigate();
  useScreenFocus(enter);
  return <section className="title-screen screen-enter" onKeyDown={(event) => {
    if (isNavigationKey(event) && event.key === 'Enter' && event.repeat) event.preventDefault();
  }}>
    <div className="title-copy">
      <div className="eyebrow"><span className="status-dot" /> AN INTERACTIVE DEVELOPER PORTFOLIO</div>
      <div className="title-overline">공간과 상호작용을 구현합니다</div>
      <h1>GAME / XR<br /><span>DEVELOPER</span><span className="heading-dot">.</span></h1>
      <p className="title-description">차원을 넘고, 작은 세계를 탐험하고.<br />프로젝트를 선택하며 개발의 이야기를 만나보세요.</p>
      <div className="title-actions">
        <button className="primary-button" ref={enter} onClick={() => navigate('/modes')}>ENTER PORTFOLIO <Icon name="arrow" /><kbd>Enter</kbd></button>
        <Link to="/projects" className="text-link">VIEW PROJECTS <Icon name="arrow" size={17} /></Link>
      </div>
      <p className="identity-note">UI FIRST DRAFT <span>/</span> 이름 · 활동명 확정 전</p>
    </div>
    <div className="title-art">
      <div className="title-art-top"><span>FEATURED PROJECT</span><span>01 / 03</span></div>
      <Artwork kind="dimension" />
      <div className="title-art-bottom"><div><span>DIMENSION TRAVELER</span><small>2D ↔ 3D · 공간 퍼즐</small></div><Link to="/projects/dimension-traveler" aria-label="Dimension Traveler 상세 보기"><Icon name="arrow" size={26} /></Link></div>
      <div className="orbit-label">SELECT A PROJECT. EXPLORE THE PROCESS.</div>
    </div>
    <div className="title-bottom"><span>THREE PROJECTS. DIFFERENT DIMENSIONS.</span><span className="scroll-cue">START EXPLORING <Icon name="arrow" size={16} /></span></div>
  </section>;
}
