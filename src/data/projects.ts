export type Category = 'Game' | 'XR' | 'Web';
export type ArtworkKind = 'dimension' | 'cell' | 'shooter';
export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  summary: string;
  category: Category;
  status: string;
  stack: string[];
  artwork: ArtworkKind;
  accent: string;
  focus: string[];
  overview: string;
  engineering: string;
  evidence: string;
  next: string;
  links: { label: string; href: string }[];
  disclosure: string;
}

// 출처: 저장소 루트 제작 기획서 06~08. 기술 주제는 구현 완료를 의미하지 않는다.
// 기간, 기여율, 팀 규모, 상세 역할은 확인 전까지 추가하지 않는다.
export const projects: Project[] = [
  {
    id: 'dimension-traveler', number: '01', title: 'Dimension Traveler',
    subtitle: '차원을 넘나드는 공간 퍼즐',
    summary: '2D와 3D 사이, 공간을 바라보는 방식을 바꾸는 프로젝트.',
    category: 'Game', status: '리메이크 진행 중', stack: ['Unity', 'C#'],
    artwork: 'dimension', accent: '#54e0d0',
    focus: ['차원 전환', 'Rigidbody 이동', '카메라 · 입력 분리'],
    overview: 'Dimension Traveler의 리메이크 프로젝트입니다. 기획서에 차원 전환, Rigidbody 이동, 카메라와 입력 분리, 테스트 설계가 정리되어 있습니다.',
    engineering: '상세 설명에서 다룰 기술 주제는 차원 전환과 이동 시스템, 카메라 및 입력의 책임 분리입니다. 각 기능의 현재 구현 상태와 설계 결정은 저장소 및 자료 확인 후 보강합니다.',
    evidence: '실제 전환 영상, 구조도, 테스트 결과는 아직 이 포트폴리오에 연결되지 않았습니다. 리메이크 진행 중이라는 상태 외에 기능 완료나 검증 성과를 주장하지 않습니다.',
    next: '실제 구현 상태를 확인하고 대표 전환 영상과 설계 설명을 연결할 예정입니다.',
    links: [{ label: 'GitHub Repository', href: 'https://github.com/MonkeyPsw/DimensionTraveler' }],
    disclosure: '프로젝트명, 기술 주제, 리메이크 진행 상태와 GitHub 주소는 제작 기획서 기준입니다.',
  },
  {
    id: 'cell-adventure', number: '02', title: 'Cell Adventure',
    subtitle: '작은 세계에서 시작하는 VR 탐험',
    summary: '가상 공간 속 오브젝트와 상호작용하는 VR 프로젝트.',
    category: 'XR', status: '구현 상태 확인 예정', stack: ['Unity', 'VR'],
    artwork: 'cell', accent: '#a99cf5',
    focus: ['VR 인터랙션', '인벤토리', '스냅 · 텔레포트'],
    overview: 'VR 인터랙션을 다루는 프로젝트입니다. 제작 기획서에 인벤토리, 스냅 중복 방지, 텔레포트가 기술 주제로 기록되어 있습니다.',
    engineering: 'SnapZone 상태 흐름과 스냅 중복 문제를 상세 사례로 정리할 계획입니다. 실제 해결 방식과 개인 기여는 확인되지 않아 아직 작성하지 않았습니다.',
    evidence: 'VR 플레이 영상과 문제 재현 및 검증 자료가 준비되지 않았습니다. 스냅 중복 문제가 해결되었다고 표시하지 않습니다.',
    next: '실제 상호작용 영상과 SnapZone 상태 흐름을 확인한 뒤 문제, 설계, 검증 순서로 정리할 예정입니다.',
    links: [],
    disclosure: '프로젝트와 기술 주제는 제작 기획서 기준이며 구현 상태, 역할과 성과는 추가 확인이 필요합니다.',
  },
  {
    id: '2d-shooter', number: '03', title: '2D Shooter',
    subtitle: '패턴과 타이밍으로 만드는 슈팅',
    summary: '탄막 패턴과 게임 시스템을 다루는 2D 슈팅 프로젝트.',
    category: 'Game', status: '구현 상태 확인 예정', stack: ['Unity', 'C#'],
    artwork: 'shooter', accent: '#e8bd7a',
    focus: ['탄막 패턴', '아이템 · HP', '코루틴'],
    overview: '2D 슈팅 프로젝트입니다. 제작 기획서에는 탄막 패턴, 아이템, HP와 코루틴이 소개할 기술 주제로 정리되어 있습니다.',
    engineering: '보스 패턴과 게임 시스템을 중심으로 코드 설명을 준비할 계획입니다. 패턴 설계와 구현 세부사항은 실제 코드 확인 후 작성합니다.',
    evidence: '보스 패턴 영상과 코드 설명이 아직 연결되지 않았습니다. 플레이 성능, 완성도나 수치화된 성과는 확인 전까지 기재하지 않습니다.',
    next: '대표 패턴 영상과 공개 가능한 코드를 확인해 기술 설명을 보강할 예정입니다.',
    links: [],
    disclosure: '프로젝트명과 기술 주제는 제작 기획서 기준입니다. 기간과 상세 기여는 확인되지 않았습니다.',
  },
];

export const categories = ['All', 'Game', 'XR', 'Web'] as const;
export type Filter = (typeof categories)[number];
export function filterProjects(filter: Filter, sort: string) {
  const result = projects.filter((project) => filter === 'All' || project.category === filter);
  return sort === 'title' ? [...result].sort((a, b) => a.title.localeCompare(b.title, 'en')) : result;
}
