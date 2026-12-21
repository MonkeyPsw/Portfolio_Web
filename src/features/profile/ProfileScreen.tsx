import { useRef } from 'react';
import { useNavigate } from 'react-router';
import { ScreenHeading } from '../../components/ScreenHeading';
import { Icon } from '../../components/Icon';
import { profile } from '../../data/profile';
import { isNavigationKey, useScreenFocus } from '../../hooks/useScreenFocus';

export function ProfileScreen() {
  const root = useRef<HTMLElement>(null);
  const navigate = useNavigate();
  useScreenFocus(root);
  return <section className="info-screen screen-enter" ref={root} tabIndex={-1} onKeyDown={(event) => { if (isNavigationKey(event) && event.key === 'Escape') { event.preventDefault(); navigate('/modes'); } }}>
    <ScreenHeading index="05" eyebrow="PROFILE" title="Behind the projects" description="개발의 관심 분야와 앞으로 채워갈 이야기." />
    <div className="info-layout"><div className="identity-panel"><div className="identity-icon"><Icon name="user" size={78} /></div><span className="eyebrow">DEVELOPER IDENTITY</span><h2>{profile.title}</h2><p>{profile.note}</p><span className="category-tag">임시 프로필</span></div><div className="info-copy"><span className="eyebrow">01 / INTRODUCTION</span><h2>공간을 연결하고,<br />상호작용을 만듭니다.</h2><p>{profile.introduction}</p><div className="focus-tags">{profile.focus.map((focus) => <span key={focus}>{focus}</span>)}</div><div className="profile-status"><div><span>RESUME</span><p>{profile.resume}</p></div><div><span>CONTACT</span><p>{profile.contact}</p></div></div><p className="unavailable-note">개인 정보와 기술 숙련도, 수상 이력은 확인 후 추가합니다.</p></div></div>
  </section>;
}
