// 자동 생성 파일 (scripts/update_live.py) — 직접 수정하지 마세요
window.LIVE_DATA = {
 "generatedAt": "2026-12-18T02:28:30.689865+00:00",
 "window": {
  "hours": 24,
  "files": 96,
  "until": "2026-12-18T02:30:00+00:00"
 },
 "source": "GDELT 2.0 Events (15분 단위 공개 파일)",
 "model": "gemini-2.5-flash",
 "stats": {
  "matched_events": 561,
  "by_category": {
   "supply_chain": 126,
   "sanctions": 129,
   "oil_commodity": 58,
   "cyber": 37,
   "fx_macro": 47,
   "maritime": 164
  },
  "top_places": [
   "United States",
   "China",
   "Saudi Arabia",
   "Iran",
   "India",
   "United Kingdom",
   "Yemen",
   "Nigeria"
  ],
  "candidates": 30
 },
 "events": [
  {
   "id": "LIVE-002",
   "lat": 24.3183,
   "lng": 118.007,
   "title": "미국 내 엔비디아 AI 반도체 유출 및 대중국 반도체 통제 강화 논란",
   "source": "local21news.com / geo.tv / radaronline.com / newsweek.com / techcrunch.com / pak",
   "sources": [
    {
     "url": "https://local21news.com/news/nation-world/commerce-secretary-howard-lutnick-faces-bipartisan-senate-grilling-over-nvidia-artificial-intelligence-chips-allegedly-reaching-china-ceo-jensen-huang-affairs-megaspeed",
     "domain": "local21news.com"
    },
    {
     "url": "https://www.geo.tv/latest/695431-two-indian-nationals-arrested-in-us-over-200m-nvidia-chip-theft",
     "domain": "geo.tv"
    },
    {
     "url": "https://radaronline.com/p/howard-lutnick-defends-record-nvidia-chips-reaching-china-predicts-indictment/",
     "domain": "radaronline.com"
    },
    {
     "url": "https://www.newsweek.com/ice-demands-custody-two-immigrants-arrested-200m-nvidia-chip-theft-12836552",
     "domain": "newsweek.com"
    },
    {
     "url": "https://techcrunch.com/2026/12/17/nvidias-board-told-to-testify-publicly-about-chip-smuggling-next-year/",
     "domain": "techcrunch.com"
    },
    {
     "url": "https://www.pakistantoday.com.pk/2026/12/17/us-police-arrest-two-indian-nationals-over-theft-recover-over-dollar200m-in-stolen-nvidia-chips",
     "domain": "pakistantoday.com.pk"
    }
   ],
   "region": "미국 캘리포니아 및 중국 푸젠",
   "category": "supply_chain",
   "summary": "미국에서 대규모 엔비디아 AI 칩 절도 사건 및 중국 우회 수출 의혹이 불거지면서 상원 청문회와 추가 조사가 이어지고 있다.",
   "impact_industries": [
    "semiconductor",
    "consumer",
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 95,
    "automotive": 30,
    "consumer": 40,
    "energy": 10,
    "manufacturing": 60,
    "chemical": 10
   },
   "risk_score": 95,
   "risk_level": "high",
   "prev_score": 95,
   "created_at": "2026-12-18T02:28:30.689865+00:00",
   "insight": {
    "why_it_matters": "첨단 반도체 보안 및 대중국 수출 통제 위반에 대한 규제가 한층 강화되어 관련 IT 및 제조 공급망 전반에 컴플라이언스 비용이 증가할 수 있다.",
    "business_impact": "고성능 반도체 및 관련 하드웨어를 다루는 기업들은 물류 보안 및 수출입 승인 프로세스를 엄격히 관리해야 한다.",
    "recommended_actions": [
     "첨단 반도체 및 IT 장비 보안 시스템 점검",
     "미국 상무부 대중국 반도체 수출 통제 규정 준수 여부 확인",
     "사내 물류 및 자산 관리 프로세스 강화"
    ],
    "confidence": 0.9
   }
  },
  {
   "id": "LIVE-004",
   "lat": 29.8336,
   "lng": -95.4002,
   "title": "미국 텍사스 주요 석유화학 플랜트 폭발 사고 발생",
   "source": "sott.net",
   "sources": [
    {
     "url": "https://www.sott.net/article/509988-Explosion-rocks-major-Texas-petrochemical-plant",
     "domain": "sott.net"
    }
   ],
   "region": "미국 텍사스 해리스 카운티",
   "category": "supply_chain",
   "summary": "미국 텍사스의 주요 석유화학 플랜트에서 폭발 사고가 발생해 인근 지역 및 관련 원자재 공급에 차질이 우려된다.",
   "impact_industries": [
    "automotive",
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 40,
    "consumer": 30,
    "energy": 70,
    "manufacturing": 75,
    "chemical": 95
   },
   "risk_score": 95,
   "risk_level": "high",
   "prev_score": 95,
   "created_at": "2026-12-18T02:28:30.689865+00:00",
   "insight": {
    "why_it_matters": "미국 주요 석유화학 거점의 생산 차질은 글로벌 기초 화학제품 및 소재 가격 상승과 공급망 병목 현상을 유발할 수 있다.",
    "business_impact": "화학 소재 및 부품을 수급하는 국내 제조 기업들은 단기적인 원자재 가격 변동 및 수급 불안에 대비해야 한다.",
    "recommended_actions": [
     "텍사스 지역 화학 소재 협력사 피해 여부 확인",
     "대체 화학 원료 공급처 리스트업",
     "재고 관리 수준 상향 조정 검토"
    ],
    "confidence": 0.85
   }
  },
  {
   "id": "LIVE-001",
   "lat": 39.9289,
   "lng": 116.388,
   "title": "미국 의회 중국산 차량 15년 이상 금지 법안 추진 및 자국 자동차 시장 영향",
   "source": "winnipegfreepress.com / thebusinessjournal.com / wiky.com",
   "sources": [
    {
     "url": "https://www.winnipegfreepress.com/arts-and-life/life/sci-tech/2026/12/17/congress-votes-to-ban-chinese-vehicles-for-at-least-15-years-its-a-boon-for-us-automakers",
     "domain": "winnipegfreepress.com"
    },
    {
     "url": "https://thebusinessjournal.com/congress-chinese-vehicle-ban-us-automakers/",
     "domain": "thebusinessjournal.com"
    },
    {
     "url": "https://wiky.com/2026/12/17/analysis-ban-on-chinese-cars-makes-us-auto-market-envy-of-the-world/",
     "domain": "wiky.com"
    }
   ],
   "region": "중국 베이징",
   "category": "supply_chain",
   "summary": "미국 의회에서 최소 15년간 중국산 차량 수입을 금지하는 방안이 추진되며 미국 자동차 시장과 완성차 공급망 전반에 변화가 예고되고 있다.",
   "impact_industries": [
    "automotive",
    "consumer",
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 90,
    "consumer": 60,
    "energy": 20,
    "manufacturing": 50,
    "chemical": 20
   },
   "risk_score": 90,
   "risk_level": "high",
   "prev_score": 90,
   "created_at": "2026-12-18T02:28:30.689865+00:00",
   "insight": {
    "why_it_matters": "미국의 대중국 자동차 진입 장벽이 제도적으로 고착화될 경우 글로벌 완성차 및 부품 공급망의 지형 변화와 공급선 다변화 압력이 가중된다.",
    "business_impact": "중국산 부품 및 완성차를 활용하는 기업들은 대체 공급처 확보 및 북미 시장 중심의 현지화 전략 재점검이 필요하다.",
    "recommended_actions": [
     "북미 수출용 차량 및 부품의 중국산 의존도 전수 조사",
     "대체 원산지 부품 공급망 발굴 및 검토",
     "미국 규제 동향에 따른 규제 준수 리스크 점검"
    ],
    "confidence": 0.85
   }
  },
  {
   "id": "LIVE-003",
   "lat": 16.8892,
   "lng": 42.5511,
   "title": "호르무즈 해협 및 홍해 인근 유조선 공격 등 중동 해상 물류 리스크 급증",
   "source": "clickorlando.com / middleeasteye.net / nypost.com / zerohedge.com / arabnews.com",
   "sources": [
    {
     "url": "https://www.clickorlando.com/news/world/2026/12/17/saudi-arabia-intercepts-2-ballistic-missiles-fired-by-houthi-rebels-and-other-mideast-news/",
     "domain": "clickorlando.com"
    },
    {
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/china-sought-safe-transit-houthis-red-sea-oil-shipments-report",
     "domain": "middleeasteye.net"
    },
    {
     "url": "https://nypost.com/2026/12/17/world-news/iran-hits-record-eight-oil-tankers-in-the-strait-of-hormuz-as-part-of-new-phase-of-management/",
     "domain": "nypost.com"
    },
    {
     "url": "https://www.middleeasteye.net/news/china-sought-safe-transit-red-sea-oil-shipments-houthis-report",
     "domain": "middleeasteye.net"
    },
    {
     "url": "https://www.zerohedge.com/energy/iran-hits-least-eight-oil-tankers-24-hour-record-war-began",
     "domain": "zerohedge.com"
    },
    {
     "url": "https://www.arabnews.com/middle-east/iran-hits-at-least-eight-oil-tankers-in-a-day-sources-say-3016815",
     "domain": "arabnews.com"
    }
   ],
   "region": "이란 테헤란 및 사우디아라비아/이스라엘 인근",
   "category": "maritime",
   "summary": "중동 해역에서 유조선을 겨냥한 공격이 잇따르고 홍해 및 호르무즈 해협의 항해 안전이 위협받으면서 에너지 해상 운송 차질 우려가 커지고 있다.",
   "impact_industries": [
    "consumer",
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 30,
    "consumer": 40,
    "energy": 90,
    "manufacturing": 70,
    "chemical": 80
   },
   "risk_score": 90,
   "risk_level": "high",
   "prev_score": 90,
   "created_at": "2026-12-18T02:28:30.689865+00:00",
   "insight": {
    "why_it_matters": "중동 발 에너지 및 원유 수송로의 불안정성은 글로벌 에너지 가격 변동성을 높이고 해상 운임 및 보험료 상승으로 직결된다.",
    "business_impact": "원유 및 화학 원료를 수입하는 제조업과 에너지 다소비 기업의 비용 부담이 커지며 대체 항로 검토가 요구된다.",
    "recommended_actions": [
     "중동 경유 해상 운송 노선 현황 파악",
     "대체 에너지 수급선 및 비축량 점검",
     "해상 운임 및 보험료 변동 모니터링 강화"
    ],
    "confidence": 0.9
   }
  },
  {
   "id": "LIVE-005",
   "lat": 42.2731,
   "lng": 41.6667,
   "title": "유럽연합, 러시아산 수입 중단한 조지아 정유소 제재 해제",
   "source": "arabnews.com",
   "sources": [
    {
     "url": "https://www.arabnews.com/world/eu-lifts-sanctions-on-georgian-oil-refinery-after-it-halted-russian-imports-3016884",
     "domain": "arabnews.com"
    }
   ],
   "region": "조지아 쿨레비",
   "category": "sanctions",
   "summary": "유럽연합이 러시아산 원유 수입을 중단한 조지아 내 정유 시설에 대한 제재를 해제하며 역내 에너지 공급망 조정이 이루어지고 있다.",
   "impact_industries": [
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 0,
    "automotive": 10,
    "consumer": 20,
    "energy": 60,
    "manufacturing": 40,
    "chemical": 50
   },
   "risk_score": 60,
   "risk_level": "medium",
   "prev_score": 60,
   "created_at": "2026-12-18T02:28:30.689865+00:00",
   "insight": {
    "why_it_matters": "서방의 대러시아 제재 체제 속에서 대체 공급망으로 편입되는 지역의 물류 및 정제 인프라 변화를 보여주는 사례이다.",
    "business_impact": "유럽 및 유라시아 지역의 에너지 및 정유 관련 공급망 변화 흐름을 파악하는 데 참고가 된다.",
    "recommended_actions": [
     "유럽 지역 에너지 조달망 다변화 동향 모니터링",
     "제재 완화 지역의 물류 인프라 활용 가능성 검토"
    ],
    "confidence": 0.75
   }
  }
 ]
};
