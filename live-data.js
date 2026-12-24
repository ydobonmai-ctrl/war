// 자동 생성 파일 (scripts/update_live.py) — 직접 수정하지 마세요
window.LIVE_DATA = {
 "generatedAt": "2026-12-24T03:25:55.027615+00:00",
 "window": {
  "hours": 24,
  "files": 95,
  "until": "2026-12-24T03:30:00+00:00"
 },
 "source": "GDELT 2.0 Events (15분 단위 공개 파일)",
 "model": "gemini-2.5-flash",
 "stats": {
  "matched_events": 415,
  "by_category": {
   "cyber": 38,
   "sanctions": 101,
   "supply_chain": 70,
   "oil_commodity": 48,
   "maritime": 129,
   "fx_macro": 29
  },
  "top_places": [
   "United States",
   "Iran",
   "Yemen",
   "Iraq",
   "China",
   "Israel",
   "Spain",
   "Saudi Arabia"
  ],
  "candidates": 30
 },
 "events": [
  {
   "id": "LIVE-008",
   "lat": 38.8951,
   "lng": -77.0364,
   "title": "미국 반도체 수출 제한으로 인한 글로벌 공급망 차질 우려",
   "source": "techcentral.ie",
   "sources": [
    {
     "url": "https://www.techcentral.ie/us-chip-export-restrictions-threaten-to-disrupt-global-supply-chains-asml-warns/",
     "domain": "techcentral.ie"
    }
   ],
   "region": "미국",
   "category": "supply_chain",
   "summary": "미국의 반도체 수출 제한 조치가 글로벌 공급망을 교란할 수 있다고 ASML이 경고함.",
   "impact_industries": [
    "semiconductor",
    "automotive",
    "consumer",
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 95,
    "automotive": 60,
    "consumer": 40,
    "energy": 20,
    "manufacturing": 70,
    "chemical": 30
   },
   "risk_score": 95,
   "risk_level": "high",
   "prev_score": 95,
   "created_at": "2026-12-24T03:25:55.027615+00:00",
   "insight": {
    "why_it_matters": "핵심 반도체 장비 및 칩에 대한 규제가 확대되면서 전방 산업 전반의 장비 수급 및 생산 차질 리스크가 커집니다.",
    "business_impact": "반도체 장비 조달 지연 및 이를 활용하는 IT·자동차·제조업의 생산 계획에 차질이 생길 수 있습니다.",
    "recommended_actions": [
     "핵심 반도체 장비 및 부품 재고 파악",
     "수출 통제 대상 품목 실시간 확인",
     "대체 장비 및 공급선 확보 가능성 검토"
    ],
    "confidence": 0.85
   }
  },
  {
   "id": "LIVE-002",
   "lat": 29.5,
   "lng": 47.75,
   "title": "호르무즈 해협 등지 보복 경고로 인한 해상 물류 리스크",
   "source": "bankingnews.gr",
   "sources": [
    {
     "url": "https://www.bankingnews.gr/diethni/articles/918881/trump-is-untrustworthy-sweeping-retaliation-iran-will-not-only-hit-us-bases-and-ships-in-hormuz%20title=",
     "domain": "bankingnews.gr"
    }
   ],
   "region": "쿠웨이트/중동",
   "category": "maritime",
   "summary": "이란 관련 보복 조치로 호르무즈 해협 내 미군 기지 및 선박이 위협받을 수 있다는 우려가 제기됨.",
   "impact_industries": [
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 30,
    "consumer": 20,
    "energy": 90,
    "manufacturing": 50,
    "chemical": 60
   },
   "risk_score": 90,
   "risk_level": "high",
   "prev_score": 90,
   "created_at": "2026-12-24T03:25:55.027615+00:00",
   "insight": {
    "why_it_matters": "중동 해상 물류의 핵심 목구멍인 호르무즈 해협의 긴장 고조는 원유 및 화학 제품 운송 차질로 직결됩니다.",
    "business_impact": "중동으로부터의 원유 및 기초유화물 수송 비용 상승 및 운항 지연 가능성이 커집니다.",
    "recommended_actions": [
     "중동 항로 운항 선박 실시간 위치 및 안전 확인",
     "비상 해상 운송 루트 검토",
     "유가 변동성에 따른 원부자재 비용 추적"
    ],
    "confidence": 0.75
   }
  },
  {
   "id": "LIVE-007",
   "lat": 35.75,
   "lng": 51.5148,
   "title": "이라크 바스라 항구 인근 유조선 및 선박 피격",
   "source": "thefrontierpost.com / middleeasteye.net",
   "sources": [
    {
     "url": "https://thefrontierpost.com/three-oil-tankers-attacked-off-iraqs-basra-port/",
     "domain": "thefrontierpost.com"
    },
    {
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/two-oil-tankers-attacked-iraqs-basra-port",
     "domain": "middleeasteye.net"
    },
    {
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/ukmto-says-another-vessel-hit-near-iraqs-basra",
     "domain": "middleeasteye.net"
    }
   ],
   "region": "이라크",
   "category": "maritime",
   "summary": "이라크 바스라 항구 인근에서 유조선들이 공격을 받고 해상 선박이 피격되는 사건이 발생함.",
   "impact_industries": [
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 0,
    "automotive": 20,
    "consumer": 10,
    "energy": 90,
    "manufacturing": 40,
    "chemical": 60
   },
   "risk_score": 90,
   "risk_level": "high",
   "prev_score": 90,
   "created_at": "2026-12-24T03:25:55.027615+00:00",
   "insight": {
    "why_it_matters": "중동 주요 산유국의 항구 및 인근 해역에서의 직접적인 선박 피격은 페르시아만 원유 수출 인프라에 직접적인 위협이 됩니다.",
    "business_impact": "중동 지역 원유 도입선 및 해상 운송의 안전 비용이 급증할 수 있습니다.",
    "recommended_actions": [
     "바스라 인근 항해 선박 안전 조치 강화",
     "원유 도입 포트폴리오 리스크 분산 검토",
     "해상 보험사 위험 평가 확인"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-004",
   "lat": 0,
   "lng": 0,
   "title": "중국 산시성 화학공장 폭발 사고",
   "source": "bignewsnetwork.com",
   "sources": [
    {
     "url": "http://www.bignewsnetwork.com/news/279521687/5-missing-1-injured-after-chemical-plant-explosion-in-north-china-shanxi",
     "domain": "bignewsnetwork.com"
    }
   ],
   "region": "중국",
   "category": "supply_chain",
   "summary": "중국 북부 산시성의 한 화학공장에서 폭발 사고가 발생해 인명 피해가 발생함.",
   "impact_industries": [
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 20,
    "consumer": 10,
    "energy": 30,
    "manufacturing": 50,
    "chemical": 85
   },
   "risk_score": 85,
   "risk_level": "high",
   "prev_score": 85,
   "created_at": "2026-12-24T03:25:55.027615+00:00",
   "insight": {
    "why_it_matters": "중국 내 화학공장 사고 발생 시 해당 지역 또는 전국 단위의 안전 점검 강화로 이어져 관련 화학 원료 생산에 차질이 생길 수 있습니다.",
    "business_impact": "중국산 기초 화학 원료 및 중간재 수급에 일시적 차질 및 가격 변동성이 발생할 수 있습니다.",
    "recommended_actions": [
     "중국산 화학 원료 재고 수준 점검",
     "대체 공급처 다변화 검토",
     "현지 공장 안전 규정 준수 여부 재확인"
    ],
    "confidence": 0.75
   }
  },
  {
   "id": "LIVE-006",
   "lat": 32.0,
   "lng": 53.0,
   "title": "미국의 대이란 봉쇄 및 유럽 천연가스 가격 변동",
   "source": "politicalwire.com / hellenicshippingnews.com",
   "sources": [
    {
     "url": "https://politicalwire.com/2026/12/23/how-the-u-s-blockade-has-crushed-irans-oil-exports/",
     "domain": "politicalwire.com"
    },
    {
     "url": "https://www.hellenicshippingnews.com/european-natural-gas-prices-slip-with-trump-iran-comments-storage-levels-in-focus/",
     "domain": "hellenicshippingnews.com"
    }
   ],
   "region": "이란/유럽",
   "category": "oil_commodity",
   "summary": "미국의 봉쇄 조치로 이란의 석유 수출이 타격을 입은 가운데, 관련 코멘트와 저장 수준에 따라 유럽 천연가스 가격이 하락함.",
   "impact_industries": [
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 20,
    "consumer": 30,
    "energy": 85,
    "manufacturing": 60,
    "chemical": 70
   },
   "risk_score": 85,
   "risk_level": "high",
   "prev_score": 85,
   "created_at": "2026-12-24T03:25:55.027615+00:00",
   "insight": {
    "why_it_matters": "에너지 공급 제재와 수급 상황에 따라 글로벌 에너지 원자재 가격 변동성이 커지고 있습니다.",
    "business_impact": "에너지 집약적 제조 공정을 가진 기업들의 에너지 비용 예측에 영향을 미칩니다.",
    "recommended_actions": [
     "에너지 가격 변동성에 따른 비용 예산 조정",
     "글로벌 에너지 재고 수준 모니터링",
     "에너지 효율화 대책 점검"
    ],
    "confidence": 0.75
   }
  },
  {
   "id": "LIVE-001",
   "lat": 39.9289,
   "lng": 116.388,
   "title": "이란 드론에서 엔비디아 칩 발견",
   "source": "local12.com / myanmarnews.net",
   "sources": [
    {
     "url": "https://local12.com/news/nation-world/nvidia-chips-were-found-in-iranian-drones-used-to-attack-us-forces-southeast-asia-china-russia-donald-trump-chinese-communist-party-rrt",
     "domain": "local12.com"
    },
    {
     "url": "http://www.myanmarnews.net/news/279519932/us-intelligence-finds-nvidia-chips-in-iranian-drones-used-against-american-forces-report",
     "domain": "myanmarnews.net"
    }
   ],
   "region": "중국/미국",
   "category": "supply_chain",
   "summary": "미국 정보당국이 미군 공격에 사용된 이란산 드론에서 엔비디아 반도체 칩이 사용된 것을 발견함.",
   "impact_industries": [
    "semiconductor",
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 80,
    "automotive": 20,
    "consumer": 10,
    "energy": 30,
    "manufacturing": 40,
    "chemical": 10
   },
   "risk_score": 80,
   "risk_level": "high",
   "prev_score": 80,
   "created_at": "2026-12-24T03:25:55.027615+00:00",
   "insight": {
    "why_it_matters": "반도체 수출 통제 및 공급망 우회 경로에 대한 규제가 강화될 가능성이 있으며 글로벌 반도체 기업들의 컴플라이언스 리스크가 증가합니다.",
    "business_impact": "대미 반도체 수출 기업 및 글로벌 공급망을 운영하는 제조 기업에 대한 2차 제재 및 수출 통제 감시가 엄격해질 수 있습니다.",
    "recommended_actions": [
     "최종사용자 확인 절차 강화",
     "반도체 우회 수출 경로 점검",
     "미국 수출 통제 규정 모니터링"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-003",
   "lat": 15.5,
   "lng": 47.5,
   "title": "예멘 후티 반군의 공격 및 타즈 지역 물류·의료난",
   "source": "middleeasteye.net / arabnews.com",
   "sources": [
    {
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/houthi-attacks-wound-14-civilians-including-six-children-yemens-taiz",
     "domain": "middleeasteye.net"
    },
    {
     "url": "https://www.arabnews.com/saudi-arabia/saudi-air-defenses-intercept-houthi-drones-launched-toward-riyadh-3017507",
     "domain": "arabnews.com"
    },
    {
     "url": "https://www.arabnews.com/middle-east/taiz-hospitals-days-from-running-out-of-fuel-medicine-officials-warn-as-houthi-siege-tightens-3017575",
     "domain": "arabnews.com"
    }
   ],
   "region": "예멘/사우디아라비아",
   "category": "maritime",
   "summary": "후티 반군의 민간인 공격 및 홍해·인근 지역 드론 공격이 지속되며 예멘 지역의 물류 및 연료 공급이 압박을 받고 있음.",
   "impact_industries": [
    "energy",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 0,
    "automotive": 20,
    "consumer": 10,
    "energy": 80,
    "manufacturing": 30,
    "chemical": 40
   },
   "risk_score": 80,
   "risk_level": "high",
   "prev_score": 80,
   "created_at": "2026-12-24T03:25:55.027615+00:00",
   "insight": {
    "why_it_matters": "홍해 및 아덴만 인근의 지정학적 불안정이 지속되면서 해운 안전에 부담을 주고 있습니다.",
    "business_impact": "유럽 및 중동을 잇는 해상 운송 루트의 리스크 프리미엄이 유지되거나 확대될 수 있습니다.",
    "recommended_actions": [
     "홍해 통과 선박의 보안 등급 상향",
     "대체 항로(희망봉 우회 등) 소요 시간 재산정",
     "해상보험료 변동 추이 모니터링"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-005",
   "lat": 38.8951,
   "lng": -77.0364,
   "title": "미국 희토류 관련 기업 인수 및 주가 변동",
   "source": "investmentwatchblog.com / fool.com",
   "sources": [
    {
     "url": "https://www.investmentwatchblog.com/who-owns-the-750-million-pentagon-backed-company-buying-usa-rare-earths-minerals/",
     "domain": "investmentwatchblog.com"
    },
    {
     "url": "https://www.fool.com/investing/2026/12/23/why-usa-rare-earth-stock-popped-on-wednesday/",
     "domain": "fool.com"
    }
   ],
   "region": "미국",
   "category": "supply_chain",
   "summary": "미국 국방부 지원을 받는 기업의 미국산 희토류 광물 인수 및 관련 기업 주가 변동이 발생함.",
   "impact_industries": [
    "semiconductor",
    "automotive",
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 60,
    "automotive": 70,
    "consumer": 20,
    "energy": 50,
    "manufacturing": 80,
    "chemical": 40
   },
   "risk_score": 80,
   "risk_level": "high",
   "prev_score": 80,
   "created_at": "2026-12-24T03:25:55.027615+00:00",
   "insight": {
    "why_it_matters": "핵심 광물 및 희토류 공급망의 탈중국화 및 미국 내재화 움직임이 가속화되고 있음을 보여줍니다.",
    "business_impact": "배터리, 모터, 반도체 제조에 필수적인 희토류 및 핵심 광물의 글로벌 조달 구조에 영향을 미칠 수 있습니다.",
    "recommended_actions": [
     "희토류 및 핵심 광물 공급망 리스크 평가",
     "미국 중심의 공급망 재편 동향 파악",
     "장기 조달 계약 조건 검토"
    ],
    "confidence": 0.7
   }
  }
 ]
};
