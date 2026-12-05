// 자동 생성 파일 (scripts/update_live.py) — 직접 수정하지 마세요
window.LIVE_DATA = {
 "generatedAt": "2026-12-05T04:26:38.127113+00:00",
 "window": {
  "hours": 24,
  "files": 94,
  "until": "2026-12-05T04:30:00+00:00"
 },
 "source": "GDELT 2.0 Events (15분 단위 공개 파일)",
 "model": "gemini-2.5-flash",
 "stats": {
  "matched_events": 492,
  "by_category": {
   "maritime": 201,
   "cyber": 14,
   "sanctions": 56,
   "fx_macro": 101,
   "oil_commodity": 58,
   "supply_chain": 62
  },
  "top_places": [
   "United States",
   "Saudi Arabia",
   "Iran",
   "United Kingdom",
   "India",
   "Syria",
   "Yemen",
   "China"
  ],
  "candidates": 30
 },
 "events": [
  {
   "id": "LIVE-002",
   "lat": 32.0,
   "lng": 53.0,
   "title": "호르무즈 해협 제재 위반 유조선 폭발 및 유가 변동",
   "source": "punchng.com / islamicinvitationturkey.com",
   "sources": [
    {
     "url": "https://punchng.com/oil-falls-to-90-amid-higher-petrol-prices/",
     "domain": "punchng.com"
    },
    {
     "url": "https://www.islamicinvitationturkey.com/irgc-three-tankers-violating-sanctions-explode-after-hitting-naval-mines-in-strait-of-hormuz/",
     "domain": "islamicinvitationturkey.com"
    }
   ],
   "region": "이란",
   "category": "oil_commodity",
   "summary": "이란 호르무즈 해협에서 제재를 위반한 유조선들이 해상 기뢰와 충돌하여 폭발하는 사건이 발생하였으며, 이는 글로벌 유가 및 휘발유 가격에 영향을 미치고 있습니다.",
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
    "energy": 95,
    "manufacturing": 50,
    "chemical": 70
   },
   "risk_score": 95,
   "risk_level": "high",
   "prev_score": 95,
   "created_at": "2026-12-05T04:26:38.127113+00:00",
   "insight": {
    "why_it_matters": "해상 원유 수송 차질과 제재 관련 리스크는 에너지 상품 가격의 급격한 변동성을 유발하여 화학 및 에너지 다소비 업종의 수익성에 직격탄이 됩니다.",
    "business_impact": "석유화학 원료 가격 상승으로 인한 제조원가 압박이 심화될 우려가 있습니다.",
    "recommended_actions": [
     "석유화학 기초 원료 재고 수준 점검",
     "유가 변동에 따른 제품 가격 전가 가능성 검토",
     "중동 항로 통항 선박의 안전 정보 확인"
    ],
    "confidence": 0.85
   }
  },
  {
   "id": "LIVE-001",
   "lat": 25.4489,
   "lng": 57.7939,
   "title": "호르무즈 해협 인근 미군 전투기 추락 및 지정학적 긴장 고조",
   "source": "kcby.com / bostonglobe.com",
   "sources": [
    {
     "url": "https://kcby.com/news/nation-world/us-f-16-fighter-jet-goes-down-near-strait-of-hormuz-pilot-rescued-iran-war-conflict-crude-oil-gas-gasoline-fuel-nuclear-weapon-president-donald-trump-pete-hegseth-department-of-war-politics",
     "domain": "kcby.com"
    },
    {
     "url": "https://www.bostonglobe.com/2026/12/04/nation/fighter-jet-crash-strait-hormuz/",
     "domain": "bostonglobe.com"
    }
   ],
   "region": "이란",
   "category": "maritime",
   "summary": "호르무즈 해협 인근에서 미군 F-16 전투기가 추락하고 파일럿이 구조된 사건과 관련하여 원유 및 가스 공급망의 안보 우려가 커지고 있습니다.",
   "impact_industries": [
    "automotive",
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 20,
    "automotive": 40,
    "consumer": 30,
    "energy": 90,
    "manufacturing": 50,
    "chemical": 60
   },
   "risk_score": 90,
   "risk_level": "high",
   "prev_score": 90,
   "created_at": "2026-12-05T04:26:38.127113+00:00",
   "insight": {
    "why_it_matters": "호르무즈 해협은 글로벌 에너지 수송의 핵심 병목 구간으로, 해당 지역의 군사적 충돌 및 긴장 고조는 즉각적인 원유 및 가스 가격 변동성 확대로 이어질 수 있습니다.",
    "business_impact": "국내 에너지 수급 비용이 상승하고 원유 의존도가 높은 석유화학 및 제조업 전반의 원가 부담이 가중될 수 있습니다.",
    "recommended_actions": [
     "중동 발 원유 및 가스 수급 동향 모니터링 강화",
     "에너지 가격 상승 대비 대체 공급선 검토",
     "해상 운송 경로 리스크 평가"
    ],
    "confidence": 0.85
   }
  },
  {
   "id": "LIVE-003",
   "lat": 23.3333,
   "lng": 45.3333,
   "title": "사우디아라비아 리아드 방향 후티 반군 미사일 요격",
   "source": "middleeasteye.net",
   "sources": [
    {
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/saudi-arabia-says-it-destroyed-missile-launched-houthis-towards-riyadh",
     "domain": "middleeasteye.net"
    }
   ],
   "region": "사우디아라비아",
   "category": "maritime",
   "summary": "예멘 후티 반군이 사우디아라비아 리아드를 향해 발사한 미사일이 요격 및 파괴되었으며, 중동 지역 물류 및 에너지 인프라 안보 위협이 지속되고 있습니다.",
   "impact_industries": [
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 20,
    "consumer": 20,
    "energy": 80,
    "manufacturing": 40,
    "chemical": 50
   },
   "risk_score": 80,
   "risk_level": "high",
   "prev_score": 80,
   "created_at": "2026-12-05T04:26:38.127113+00:00",
   "insight": {
    "why_it_matters": "중동 주요 거점에 대한 직접적인 미사일 공격 시도는 중동 역내 원유 생산 및 수출 시설의 물리적 안보 불안을 증대시킵니다.",
    "business_impact": "중동 의존도가 높은 국내 에너지 및 플랜트 수출 기업의 현장 리스크가 가중됩니다.",
    "recommended_actions": [
     "사우디 및 중동 인근 진출 사업장의 보안 태세 점검",
     "지역 내 물류 이동 경로의 안전성 확인"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-005",
   "lat": 54.0,
   "lng": -4.0,
   "title": "영국, 사이버 공격 피해 기업의 해커 랜섬웨어 지불 금지 추진",
   "source": "eandt.theiet.org / independent.co.uk",
   "sources": [
    {
     "url": "https://eandt.theiet.org/2026/12/04/power-stations-and-hospitals-be-banned-paying-hackers-after-cyber-attacks",
     "domain": "eandt.theiet.org"
    },
    {
     "url": "https://www.independent.co.uk/news/uk/home-news/uk-ransomware-payment-ban-public-sector-b3096892.html",
     "domain": "independent.co.uk"
    }
   ],
   "region": "영국",
   "category": "cyber",
   "summary": "영국에서 전력망과 병원 등 주요 기반 시설을 대상으로 한 랜섬웨어 공격 대응의 일환으로 해커에 대한 금전 지급을 금지하는 법안 및 정책이 추진되고 있습니다.",
   "impact_industries": [
    "semiconductor",
    "automotive",
    "energy",
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 40,
    "automotive": 40,
    "consumer": 30,
    "energy": 60,
    "manufacturing": 50,
    "chemical": 30
   },
   "risk_score": 60,
   "risk_level": "medium",
   "prev_score": 60,
   "created_at": "2026-12-05T04:26:38.127113+00:00",
   "insight": {
    "why_it_matters": "글로벌 규제 당국이 사이버 공격 대응에 있어 강경 노선을 취함에 따라, 해외에 진출한 제조 및 인프라 관련 기업들의 철저한 보안 체계 구축이 필수가 되고 있습니다.",
    "business_impact": "사이버 보안 사고 발생 시 대응 지침 변화 및 공급망 연계 기업의 보안 감사 요구가 증가할 수 있습니다.",
    "recommended_actions": [
     "해외 법인 및 공장의 랜섬웨어 대비 백업 체계 점검",
     "글로벌 사이버 보안 규정 준수 여부 자체 진단"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-006",
   "lat": 38.8951,
   "lng": -77.0364,
   "title": "바시코르토스탄·우즈베키스탄 철강 플랜트 및 영국 이스라엘 연계 무기 공장 관련 공급망 마찰",
   "source": "pravdareport.com / dailymail.com",
   "sources": [
    {
     "url": "https://pravdareport.com/news/world/175717-baskortostan-uzbekistan-steel-plant/",
     "domain": "pravdareport.com"
    },
    {
     "url": "https://www.dailymail.com/news/article-16346049/Palestine-Action-activists-Israel-linked-arms-factory-convicted.html",
     "domain": "dailymail.com"
    }
   ],
   "region": "영국",
   "category": "supply_chain",
   "summary": "철강 플랜트 프로젝트 및 이스라엘 연계 무기 제조 공장에 대한 환경·반전 운동가들의 활동과 법적 처벌 등 공급망 관련 마찰이 발생하고 있습니다.",
   "impact_industries": [
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 30,
    "consumer": 20,
    "energy": 30,
    "manufacturing": 60,
    "chemical": 20
   },
   "risk_score": 60,
   "risk_level": "medium",
   "prev_score": 60,
   "created_at": "2026-12-05T04:26:38.127113+00:00",
   "insight": {
    "why_it_matters": "지정학적 갈등과 사회적 갈등이 특정 제조 시설이나 플랜트 공급망의 운영 차질로 이어질 수 있어 원부자재 조달 시 평판 및 규제 리스크를 점검해야 합니다.",
    "business_impact": "글로벌 소재 및 부품 조달처의 사회적 책임(ESG) 이슈와 연계된 공급망 중단 가능성이 제기됩니다.",
    "recommended_actions": [
     "철강 및 핵심 원부자재 공급망의 대체처 확보",
     "협력 업체의 ESG 및 지정학적 리스크 평가"
    ],
    "confidence": 0.75
   }
  },
  {
   "id": "LIVE-004",
   "lat": 51.5,
   "lng": -0.116667,
   "title": "국제해사기구(IMO) 글로벌 해운 탄소 배출 규제 및 수수료 합의 연기",
   "source": "bnnbloomberg.ca / marinelink.com",
   "sources": [
    {
     "url": "https://www.bnnbloomberg.ca/business/international/2026/12/04/countries-again-delay-decision-on-global-fee-for-shipping-emissions/",
     "domain": "bnnbloomberg.ca"
    },
    {
     "url": "https://www.marinelink.com/news/imo-talks-end-without-decision-shipping-544813",
     "domain": "marinelink.com"
    }
   ],
   "region": "영국",
   "category": "maritime",
   "summary": "국가들이 해운 탄소 배출에 대한 글로벌 수수료 도입 결정을 다시 한번 연기하면서 해운 물류 비용 체계에 대한 불확실성이 지속되고 있습니다.",
   "impact_industries": [
    "consumer",
    "energy",
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 30,
    "consumer": 40,
    "energy": 40,
    "manufacturing": 50,
    "chemical": 30
   },
   "risk_score": 50,
   "risk_level": "medium",
   "prev_score": 50,
   "created_at": "2026-12-05T04:26:38.127113+00:00",
   "insight": {
    "why_it_matters": "해운 탄소 규제 도입 연기는 단기적인 물류비용 급등 압박을 덜어주지만, 장기적인 친환경 선박 전환 및 해상 운임 산정 방식의 변화 예고라는 점에서 지속적인 모니터링이 필요합니다.",
    "business_impact": "수출입 물류비 예산 수립 시 장기 규제 변화에 따른 운임 변동 가능성을 반영해야 합니다.",
    "recommended_actions": [
     "해운사별 친환경 부과금 도입 동향 파악",
     "장기 물류 계약 시 환경 규제 조항 검토"
    ],
    "confidence": 0.8
   }
  }
 ]
};
