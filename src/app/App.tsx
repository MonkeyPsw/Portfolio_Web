import { useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation, type Location } from 'react-router';
import { TitleScreen } from '../features/title/TitleScreen';
import { ModeSelect } from '../features/modes/ModeSelect';
import { ProjectSelect } from '../features/projects/ProjectSelect';
import { ProjectDetailPage, ProjectDialog } from '../features/projects/ProjectDetail';
import { CareerScreen } from '../features/career/CareerScreen';
import { ProfileScreen } from '../features/profile/ProfileScreen';
import { projects } from '../data/projects';
import { Icon } from '../components/Icon';

function NotFound() { return <section className="empty-state"><span className="eyebrow">404 / NOT FOUND</span><h1>이 공간은 아직 비어 있습니다.</h1><Link className="primary-button" to="/projects">프로젝트 목록으로 <Icon name="arrow" /></Link></section>; }
export default function App() {
  const location = useLocation();
  const candidate = (location.state as { background?: Location } | null)?.background;
  const detail = projects.find((project) => location.pathname === '/projects/' + project.id);
  const background = detail && candidate?.pathname === '/projects' ? candidate : undefined;
  const activePath = background?.pathname || location.pathname;
  const [selectedId, setSelectedId] = useState(detail?.id || projects[0].id);
  const screen = activePath === '/' ? 'START SCREEN' : activePath === '/modes' ? 'MODE SELECT' : activePath.startsWith('/projects') ? 'PROJECT SELECT' : activePath === '/career' ? 'CAREER' : 'PROFILE';
  useEffect(() => { document.title = (detail ? detail.title : screen) + ' — PROJECT SELECT'; }, [detail, screen]);
  return <div className="app-shell">
    <a href="#main-content" className="skip-link">본문으로 건너뛰기</a>
    <header className="site-header"><Link className="brand" to="/" aria-label="PROJECT SELECT 홈"><svg viewBox="0 0 36 40" aria-hidden="true"><path d="M18 2 34 11v18L18 38 2 29V11Z" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="m13 11 15 9-15 9Z" fill="currentColor" /></svg><span>PROJECT SELECT<small>GAME / XR PORTFOLIO</small></span></Link><nav aria-label="주 탐색"><NavLink to="/" end>Home</NavLink><NavLink to="/projects">Projects</NavLink><NavLink to="/career">Career</NavLink><NavLink to="/profile">Profile</NavLink><span className="nav-divider" /><span className="nav-pending" title="공개 이력서 준비 중">Resume <span>준비 중</span></span><span className="nav-pending" title="공개 연락처 확인 예정">Contact <span>준비 중</span></span></nav><Link to="/projects?view=grid" className="quick-link"><Icon name="grid" size={15} /> QUICK VIEW</Link></header>
    <main id="main-content" className="main-content">
      <Routes location={background || location}>
        <Route path="/" element={<TitleScreen />} />
        <Route path="/modes" element={<ModeSelect />} />
        <Route path="/projects" element={<ProjectSelect selectedId={selectedId} onSelect={setSelectedId} />} />
        <Route path="/projects/:slug" element={detail ? <ProjectDetailPage project={detail} /> : <NotFound />} />
        <Route path="/career" element={<CareerScreen />} />
        <Route path="/profile" element={<ProfileScreen />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
    <footer className="site-footer"><div className="footer-location"><span className="status-dot" /><span>{screen}</span></div><div className="key-hints"><span><kbd>↑</kbd><kbd>↓</kbd><kbd>←</kbd><kbd>→</kbd> Select</span><span><kbd>Enter</kbd> Open</span><span><kbd>Esc</kbd> Back</span></div><div className="footer-note"><Icon name="sound" size={14} /> SOUND OFF<span>UI DRAFT / V.01</span></div></footer>
    {background && detail && <ProjectDialog project={detail} />}
  </div>;
}
