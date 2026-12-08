// 자동 생성 파일 (scripts/update_live.py) — 직접 수정하지 마세요
window.LIVE_DATA = {
 "generatedAt": "2026-12-08T08:17:41.009561+00:00",
 "window": {
  "hours": 24,
  "files": 96,
  "until": "2026-12-08T08:15:00+00:00"
 },
 "source": "GDELT 2.0 Events (15분 단위 공개 파일)",
 "model": "gemini-2.5-flash",
 "stats": {
  "matched_events": 489,
  "by_category": {
   "maritime": 224,
   "supply_chain": 45,
   "cyber": 14,
   "sanctions": 90,
   "oil_commodity": 38,
   "fx_macro": 78
  },
  "top_places": [
   "United States",
   "Iran",
   "United Kingdom",
   "India",
   "China",
   "United Arab Emirates",
   "Russia",
   "Israel"
  ],
  "candidates": 30
 },
 "events": [
  {
   "id": "LIVE-001",
   "lat": 38.8951,
   "lng": -77.0364,
   "title": "호르무즈 해협 및 중동 해상 물류 차질과 유조선 공격",
   "source": "newcastleherald.com.au / asiaone.com / seekingalpha.com",
   "sources": [
    {
     "url": "https://www.newcastleherald.com.au/story/9404926/iran-says-four-oil-tankers-on-fire-in-strait-of-hormuz/",
     "domain": "newcastleherald.com.au"
    },
    {
     "url": "https://www.asiaone.com/asia/us-military-hits-tanker-trying-evade-its-blockade-iranian-ports",
     "domain": "asiaone.com"
    },
    {
     "url": "https://seekingalpha.com/news/4680173-crude-oil-falls-for-third-straight-session-as-resilient-supply-outweighs-attacks-on-shipping",
     "domain": "seekingalpha.com"
    }
   ],
   "region": "중동",
   "category": "maritime",
   "summary": "호르무즈 해협 인근에서 유조선 화재 및 해상 공격, 미군의 봉쇄 조치 등이 발생하며 원유 및 에너지 수송 경로에 직접적인 차질이 발생하고 있습니다.",
   "impact_industries": [
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 20,
    "automotive": 30,
    "consumer": 20,
    "energy": 90,
    "manufacturing": 60,
    "chemical": 50
   },
   "risk_score": 90,
   "risk_level": "high",
   "prev_score": 90,
   "created_at": "2026-12-08T08:17:41.009561+00:00",
   "insight": {
    "why_it_matters": "호르무즈 해협은 글로벌 에너지 수송의 핵심 요충지로, 해당 지역의 선박 피격과 군사 충돌은 원유 및 LNG 도입 비용 급등과 공급 불안을 초래합니다.",
    "business_impact": "국내 에너지 수급 비용이 상승하고 해상 운송 리스크로 인해 화학 및 제조 부문의 원가 부담이 가중될 수 있습니다.",
    "recommended_actions": [
     "중동 발 원유 및 LNG 수송 선박의 운항 경로 및 실시간 위치 점검",
     "비상 대체 수송 루트 및 2~3개월분 원유 재고 수준 확인",
     "해상 운임(SCFI) 및 중동 지정학 리스크 지표 모니터링 강화"
    ],
    "confidence": 0.95
   }
  },
  {
   "id": "LIVE-002",
   "lat": 27.9854,
   "lng": 116.356,
   "title": "엔비디아 고성능 칩 및 서버의 대만 우회 및 중국 밀거래 적발",
   "source": "econotimes.com / en.globes.co.il",
   "sources": [
    {
     "url": "https://econotimes.com/Taiwan-Prosecutors-Charge-Eight-Over-Alleged-Diversion-of-130-Servers-With-Nvidia-B300-Chips-1784444",
     "domain": "econotimes.com"
    },
    {
     "url": "https://en.globes.co.il/en/article-to-buy-mellanox-nvidia-made-covert-china-deal-report-1001566652",
     "domain": "en.globes.co.il"
    }
   ],
   "region": "대만/중국",
   "category": "supply_chain",
   "summary": "대만 검찰이 엔비디아 B300 칩과 서버의 불법 우회 반출 혐의로 관련자들을 기소하고, 중국 대상 밀거래 정황이 보도되었습니다.",
   "impact_industries": [
    "semiconductor",
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 90,
    "automotive": 20,
    "consumer": 10,
    "energy": 10,
    "manufacturing": 40,
    "chemical": 10
   },
   "risk_score": 90,
   "risk_level": "high",
   "prev_score": 90,
   "created_at": "2026-12-08T08:17:41.009561+00:00",
   "insight": {
    "why_it_matters": "미국의 대중국 반도체 수출 통제망을 우회하려는 불법 유통 시도가 지속됨에 따라 글로벌 반도체 공급망에 대한 규제가 더욱 강화될 가능성이 큽니다.",
    "business_impact": "첨단 반도체 조달 과정에서 컴플라이언스 리스크가 증가하며, 국내 IT 및 반도체 장비 기업의 우회 거래 연루 여부 점검이 필요합니다.",
    "recommended_actions": [
     "첨단 반도체 및 서버 도입 시 최종사용자(End-User) 검증 프로세스 재확인",
     "미국의 대중국 반도체 제재 확대에 따른 공급망 영향 평가",
     "협력 업체의 우회 수출 연루 가능성 컴플라이언스 자체 감사"
    ],
    "confidence": 0.9
   }
  },
  {
   "id": "LIVE-003",
   "lat": 39.828175,
   "lng": -98.5795,
   "title": "글로벌 유통 및 소비재 기업 대상 연쇄 사이버 랜섬웨어 공격",
   "source": "insurancebusinessmag.com / perthnow.com.au",
   "sources": [
    {
     "url": "https://www.insurancebusinessmag.com/us/news/breaking-news/nespresso-owner-nestle-hit-by-us80-million-cyber-ransom-demand-600248.aspx",
     "domain": "insurancebusinessmag.com"
    },
    {
     "url": "https://www.perthnow.com.au/news/woolworths-website-and-app-down-days-after-major-cyber-breach-c-23268987",
     "domain": "perthnow.com.au"
    },
    {
     "url": "https://www.perthnow.com.au/news/business/woolworths-shuts-down-online-shopping-as-it-investigates-further-cyber-security-incident-c-23268796",
     "domain": "perthnow.com.au"
    }
   ],
   "region": "호주/미국",
   "category": "cyber",
   "summary": "네슬레(네스프레소)와 호주 울워스 등 주요 글로벌 유통·소비재 기업들이 사이버 공격과 랜섬웨어 요구, 시스템 중단 사태를 겪었습니다.",
   "impact_industries": [
    "consumer"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 10,
    "consumer": 85,
    "energy": 10,
    "manufacturing": 30,
    "chemical": 10
   },
   "risk_score": 85,
   "risk_level": "high",
   "prev_score": 85,
   "created_at": "2026-12-08T08:17:41.009561+00:00",
   "insight": {
    "why_it_matters": "연말 쇼핑 시즌을 앞두고 물류 및 온라인 쇼핑 시스템을 겨냥한 사이버 위협이 급증하여 공급망 전반의 디지털 보안 취약성이 드러났습니다.",
    "business_impact": "소비재 및 유통 기업의 온라인 주문, 물류 데이터 처리 시스템 마비로 인한 영업 차질 및 고객 정보 유출 리스크가 확대됩니다.",
    "recommended_actions": [
     "사내 물류 및 이커머스 시스템 보안 취약점 긴급 패치 및 모니터링",
     "랜섬웨어 대응 백업 시스템 정상 작동 여부 재확인",
     "사이버 침해 사고 발생 시 대응 매뉴얼(BCP) 점검"
    ],
    "confidence": 0.9
   }
  },
  {
   "id": "LIVE-004",
   "lat": 41.0,
   "lng": 75.0,
   "title": "키르기스스탄의 에너지 음료 수입 6개월 금지 조치",
   "source": "akipress.com",
   "sources": [
    {
     "url": "https://akipress.com/news:935050:Kyrgyzstan_imposes_six-month_ban_on_energy_drink_imports/",
     "domain": "akipress.com"
    }
   ],
   "region": "키르기스스탄",
   "category": "sanctions",
   "summary": "키르기스스탄 정부가 에너지 음료 수입에 대해 6개월간의 한시적 금지 조치를 부과했습니다.",
   "impact_industries": [
    "consumer"
   ],
   "industry_scores": {
    "semiconductor": 0,
    "automotive": 0,
    "consumer": 60,
    "energy": 0,
    "manufacturing": 20,
    "chemical": 10
   },
   "risk_score": 60,
   "risk_level": "medium",
   "prev_score": 60,
   "created_at": "2026-12-08T08:17:41.009561+00:00",
   "insight": {
    "why_it_matters": "중앙아시아 지역 내 특정 소비재 품목에 대한 갑작스러운 수입 제한은 해당 국가로 수출하는 식음료 및 소비재 기업의 판로에 직접적인 타격을 줍니다.",
    "business_impact": "중앙아시아 시장을 타깃으로 하는 국내 식음료 및 소비재 제조사의 수출 물량 조정 및 대체 시장 발굴이 불가피합니다.",
    "recommended_actions": [
     "중앙아시아 지역 향 소비재 수출 계약 및 통관 현황 점검",
     "규제 대상 품목 세부 요건 확인 및 대체 수출선 검토",
     "현지 파트너사를 통한 규제 해제 시점 및 예외 조항 모니터링"
    ],
    "confidence": 0.85
   }
  },
  {
   "id": "LIVE-005",
   "lat": 10.0,
   "lng": 79.75,
   "title": "스리랑카 해군의 불법 조업 단속 강화 및 인접 해역 통제",
   "source": "lankanewspapers.com",
   "sources": [
    {
     "url": "https://www.lankanewspapers.com/2026/12/08/sri-lanka-navy-arrests-15-indian-fishermen-for-illegal-bottom-trawling-near-delft-island",
     "domain": "lankanewspapers.com"
    }
   ],
   "region": "스리랑카",
   "category": "maritime",
   "summary": "스리랑카 해군이 인근 해역에서 불법 저인망 어업 단속을 강화하고 외국 선박을 나포했습니다.",
   "impact_industries": [],
   "industry_scores": {
    "semiconductor": 0,
    "automotive": 0,
    "consumer": 20,
    "energy": 10,
    "manufacturing": 10,
    "chemical": 0
   },
   "risk_score": 20,
   "risk_level": "low",
   "prev_score": 20,
   "created_at": "2026-12-08T08:17:41.009561+00:00",
   "insight": {
    "why_it_matters": "남아시아 주요 해상 통로 인근에서의 해군 단속 및 통제 강화는 주변 해역을 지나는 화물선의 운항 환경에 영향을 미칠 수 있습니다.",
    "business_impact": "직접적인 제조업 타격은 제한적이나, 인도양 연안 해상 물류의 우회 및 통항 지연 가능성을 점검해야 합니다.",
    "recommended_actions": [
     "인도양 및 남아시아 해역 통항 선박의 안전 운항 지침 재확인",
     "현지 항만 당국의 규제 및 단속 동향 파악"
    ],
    "confidence": 0.75
   }
  }
 ]
};
