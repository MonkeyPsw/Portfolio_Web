import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react';
import { Link, useNavigate } from 'react-router';
import { Artwork } from '../../components/Artwork';
import { Icon } from '../../components/Icon';
import type { Project } from '../../data/projects';
import { isNavigationKey } from '../../hooks/useScreenFocus';

function DetailContent({ project, onClose, closeRef }: { project: Project; onClose?: () => void; closeRef?: RefObject<HTMLButtonElement | null> }) {
  const [section, setSection] = useState('overview');
  const sections = [
    { id: 'overview', label: 'Overview', number: '01', heading: '프로젝트 소개', body: project.overview },
    { id: 'engineering', label: 'Engineering', number: '02', heading: '살펴볼 기술 주제', body: project.engineering },
    { id: 'results', label: 'Results', number: '03', heading: '검증 자료 준비 상태', body: project.evidence },
    { id: 'retrospective', label: 'Retrospective', number: '04', heading: '다음 기록', body: project.next },
  ];
  return <>
    <header className="detail-header"><div><span className="eyebrow">{project.number} / PROJECT DETAILS</span><h1 id="detail-title">{project.title}</h1></div>{onClose ? <button ref={closeRef} className="detail-close" onClick={onClose} aria-label="상세 닫기"><span>CLOSE</span><kbd>Esc</kbd><Icon name="close" /></button> : <Link to="/projects" aria-label="프로젝트 목록으로" className="detail-close"><span>목록으로</span><Icon name="back" /></Link>}</header>
    <div className="detail-scroll">
      <div className="detail-hero"><Artwork kind={project.artwork} /><div className="detail-summary"><span className="category-tag">{project.category.toUpperCase()}</span><h2>{project.subtitle}</h2><p>{project.summary}</p><dl><div><dt>STATUS</dt><dd>{project.status}</dd></div><div><dt>STACK</dt><dd>{project.stack.join(' / ')}</dd></div><div><dt>CONTENT</dt><dd>기획서 기반 · 상세 자료 준비 중</dd></div></dl>{project.links.length ? <div className="detail-links">{project.links.map((link) => <a className="outline-button" key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label}<Icon name="external" size={16} /></a>)}</div> : <p className="unavailable-note">공개 저장소 · 데모 링크 미등록</p>}</div></div>
      <nav className="detail-tabs" aria-label="프로젝트 상세 섹션">{sections.map((item) => <a key={item.id} className={section === item.id ? 'active' : ''} href={'#' + item.id} onClick={(event) => { event.preventDefault(); setSection(item.id); const target = event.currentTarget.closest('.detail-scroll')?.querySelector<HTMLElement>('#' + item.id); target?.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); }}>{item.label}</a>)}</nav>
      <div className="detail-sections">{sections.map((item) => <section id={item.id} key={item.id} className="detail-section"><span className="section-number">{item.number}</span><div><h2>{item.heading}</h2><p>{item.body}</p>{item.id === 'engineering' && <div className="focus-tags">{project.focus.map((focus) => <span key={focus}>{focus}</span>)}</div>}</div></section>)}<p className="detail-disclosure"><strong>정보 구분</strong>{project.disclosure} 현재 이미지는 실제 플레이 화면이 아닌 UI 검토용 임시 비주얼입니다.</p></div>
    </div>
  </>;
}
export function ProjectDetailPage({ project }: { project: Project }) {
  const heading = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  useEffect(() => { heading.current?.focus(); window.scrollTo(0, 0); }, [project.id]);
  return <article className="detail-page screen-enter" ref={heading} tabIndex={-1} onKeyDown={(event) => {
    if (isNavigationKey(event) && event.key === 'Escape') { event.preventDefault(); navigate('/projects'); }
  }}><DetailContent project={project} /></article>;
}
export function ProjectDialog({ project }: { project: Project }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const closingRef = useRef(false);
  const [closing, setClosing] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const navigate = useNavigate();
  const close = () => {
    if (closingRef.current) return;
    closingRef.current = true;
    setClosing(true);
    timer.current = setTimeout(() => navigate(-1), matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 160);
  };
  useLayoutEffect(() => {
    // Keep the actual opener through StrictMode's effect setup/cleanup replay.
    const element = dialog.current;
    if (!opener.current) opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    element?.showModal();
    closeButton.current?.focus();
    return () => {
      clearTimeout(timer.current);
      element?.close();
      document.body.style.overflow = previousOverflow;
      // Restore after React detaches the dialog and the browser removes modality.
      requestAnimationFrame(() => {
        if (opener.current?.isConnected && !document.querySelector('dialog[open]')) {
          opener.current.focus({ preventScroll: true });
        }
      });
    };
  }, []);
  return <dialog className={'project-dialog ' + (closing ? 'is-closing' : '')} ref={dialog} aria-labelledby="detail-title" onCancel={(event) => { event.preventDefault(); close(); }} onKeyDown={(event) => {
    event.stopPropagation();
    if (event.key === 'Enter' && event.repeat) event.preventDefault();
    if (event.key === 'Escape') { event.preventDefault(); close(); }
    // Native modality blocks background interaction; explicit wrapping keeps Tab inside.
    if (event.key === 'Tab') {
      const elements = Array.from(dialog.current?.querySelectorAll<HTMLElement>('button, a[href], [tabindex="0"]') || []);
      const first = elements[0], last = elements[elements.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
    }
  }} onClick={(event) => {
    if (event.target !== event.currentTarget) return;
    const rect = event.currentTarget.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) close();
  }}><DetailContent project={project} onClose={close} closeRef={closeButton} /></dialog>;
}
