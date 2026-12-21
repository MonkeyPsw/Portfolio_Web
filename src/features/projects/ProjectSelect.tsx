import { useEffect, useLayoutEffect, useRef, type CSSProperties } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router';
import { Artwork } from '../../components/Artwork';
import { Icon } from '../../components/Icon';
import { ScreenHeading } from '../../components/ScreenHeading';
import { categories, filterProjects, type Filter, type Project } from '../../data/projects';
import { isNavigationKey } from '../../hooks/useScreenFocus';

export function ProjectSelect({ selectedId, onSelect }: { selectedId: string; onSelect: (id: string) => void }) {
  const [params, setParams] = useSearchParams();
  const latestParams = useRef(params);
  const location = useLocation();
  const navigate = useNavigate();
  const filter = (categories as readonly string[]).includes(params.get('filter') || '') ? params.get('filter') as Filter : 'All';
  const sort = params.get('sort') === 'title' ? 'title' : 'featured';
  const grid = params.get('view') === 'grid';
  const visible = filterProjects(filter, sort);
  const selected = visible.find((project) => project.id === selectedId) || visible[0];
  const rows = useRef<Record<string, HTMLButtonElement | null>>({});
  useEffect(() => { latestParams.current = params; }, [params]);
  const changeParam = (name: string, value: string) => {
    // Keep rapid filter/sort changes together while router transitions are pending.
    const next = new URLSearchParams(latestParams.current);
    value ? next.set(name, value) : next.delete(name);
    latestParams.current = next;
    setParams(next, { replace: true });
  };
  const open = (project: Project) => {
    onSelect(project.id);
    navigate('/projects/' + project.id, { state: { background: location } });
  };
  useLayoutEffect(() => {
    // 처음 진입할 때만 포커스. 필터 조작과 팝업 복귀에서는 기존 포커스를 보존한다.
    rows.current[selected?.id || selectedId]?.focus({ preventScroll: true });
  }, []);
  return <section className="projects-screen screen-enter" onKeyDown={(event) => {
    if (!isNavigationKey(event)) return;
    if (event.key === 'Escape') { event.preventDefault(); navigate('/modes'); }
    if (event.repeat && event.key === 'Enter') event.preventDefault();
    if (!selected || !['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    if (!(event.target instanceof HTMLElement && event.target.closest('[data-project-row]'))) return;
    event.preventDefault();
    let index = visible.findIndex((project) => project.id === selected.id);
    if (event.key === 'Home') index = 0;
    else if (event.key === 'End') index = visible.length - 1;
    else index = (index + (['ArrowDown', 'ArrowRight'].includes(event.key) ? 1 : -1) + visible.length) % visible.length;
    const project = visible[index]; onSelect(project.id); rows.current[project.id]?.focus({ preventScroll: true });
    rows.current[project.id]?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
  }}>
    <ScreenHeading index="03" eyebrow="PROJECT SELECT" title="Select a project" description="선택한 프로젝트의 공간으로 들어가 보세요." />
    <div className="project-toolbar">
      <div className="filters" role="group" aria-label="프로젝트 분류">{categories.map((category) => <button key={category} aria-pressed={filter === category} className={filter === category ? 'active' : ''} onClick={() => changeParam('filter', category === 'All' ? '' : category)}>{category}<span>{filterProjects(category, 'featured').length.toString().padStart(2, '0')}</span></button>)}</div>
      <div className="view-tools"><label className="sort-label"><span className="sr-only">프로젝트 정렬</span><select value={sort} onChange={(event) => changeParam('sort', event.target.value === 'featured' ? '' : event.target.value)}><option value="featured">추천 순</option><option value="title">이름 순</option></select></label><button className="icon-button" aria-label={grid ? '선곡형 목록 보기' : 'Quick View 카드 보기'} aria-pressed={grid} onClick={() => changeParam('view', grid ? '' : 'grid')}><Icon name={grid ? 'list' : 'grid'} /></button></div>
    </div>
    {selected ? <div className={grid ? 'project-grid' : 'project-selector'}>
      {!grid && <aside className="project-preview" aria-label="선택 프로젝트 미리보기">
        <div className="preview-image" key={selected.id}><Artwork kind={selected.artwork} /><span className="preview-index">{selected.number}<span> / 03</span></span></div>
        <div className="preview-info" key={selected.id + '-info'}><div className="eyebrow"><span className="status-dot" /> {selected.category.toUpperCase()} PROJECT <span className="preview-status">{selected.status}</span></div><h2>{selected.title}</h2><p>{selected.summary}</p><div className="preview-focus"><span>FOCUS</span><strong>{selected.focus.join(' / ')}</strong></div><button className="primary-button" onClick={() => open(selected)}>VIEW DETAILS <Icon name="arrow" size={18} /></button></div>
      </aside>}
      <div className={grid ? 'quick-cards' : 'project-list-panel'}>
        <div className="list-caption"><span>{grid ? 'QUICK VIEW' : 'PROJECT LIBRARY'}</span><span>{String(visible.length).padStart(2, '0')} PROJECTS</span></div>
        <div className="project-list" role="group" aria-label="프로젝트 목록">
          {visible.map((project) => <button key={project.id} data-project-row={project.id} ref={(node) => { rows.current[project.id] = node; }} className={'project-row ' + (selected.id === project.id ? 'is-selected' : '')} aria-label={project.title + ' 상세 보기'} aria-current={selected.id === project.id ? 'true' : undefined} tabIndex={selected.id === project.id ? 0 : -1} onFocus={() => onSelect(project.id)} onPointerEnter={(event) => { if (event.pointerType === 'mouse') onSelect(project.id); }} onClick={() => open(project)} style={{ '--project-accent': project.accent } as CSSProperties}>
            <Artwork kind={project.artwork} />
            <span className="row-index">{project.number}</span><span className="row-copy"><span className="row-category">{project.category.toUpperCase()} <span> / {project.status}</span></span><strong>{project.title}</strong><span className="row-subtitle">{project.subtitle}</span><span className="row-stack">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</span></span><span className="row-arrow"><Icon name="arrow" /></span>
          </button>)}
        </div>
        {!grid && <div className="list-note"><span className="mini-cross">+</span><div><strong>Every project, a different perspective.</strong><p>실제 프로젝트 정보에 임시 콘셉트 비주얼을 더했습니다.<br />프로젝트를 선택하면 준비 중인 기술 이야기를 확인할 수 있습니다.</p></div></div>}
        <div className="library-bottom"><span className="status-dot" /> {grid ? 'CLICK A CARD TO EXPLORE' : 'SELECT → EXPLORE → DISCOVER'}<span>{String(visible.findIndex((p) => p.id === selected.id) + 1).padStart(2, '0')} / {String(visible.length).padStart(2, '0')}</span></div>
      </div>
    </div> : <div className="empty-state"><span className="empty-index">00</span><h2>아직 연결된 Web 프로젝트가 없습니다.</h2><p>PlayCanvas 웹 이식은 공개 범위를 확인한 뒤 추가할 예정입니다.</p><button className="text-link" onClick={() => changeParam('filter', '')}>전체 프로젝트 보기 <Icon name="arrow" /></button></div>}
    <p className="content-disclosure">CONTENT NOTE <span>기술 주제는 제작 기획서 기준입니다. 상세 구현 상태와 증거 자료는 확인 후 보강합니다.</span><Link to="/profile">PROFILE <Icon name="arrow" size={14} /></Link></p>
  </section>;
}
