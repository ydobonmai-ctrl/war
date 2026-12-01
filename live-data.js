// 자동 생성 파일 (scripts/update_live.py) — 직접 수정하지 마세요
window.LIVE_DATA = {
 "generatedAt": "2026-12-01T11:56:05.608765+00:00",
 "window": {
  "hours": 24,
  "files": 94,
  "until": "2026-12-01T12:00:00+00:00"
 },
 "source": "GDELT 2.0 Events (15분 단위 공개 파일)",
 "model": "gemini-2.5-flash",
 "stats": {
  "matched_events": 372,
  "by_category": {
   "oil_commodity": 74,
   "fx_macro": 54,
   "maritime": 92,
   "cyber": 28,
   "sanctions": 89,
   "supply_chain": 35
  },
  "top_places": [
   "United States",
   "Saudi Arabia",
   "Ukraine",
   "Yemen",
   "China",
   "Russia",
   "Iraq",
   "Israel"
  ],
  "candidates": 30
 },
 "events": [
  {
   "id": "LIVE-008",
   "lat": 15.3547,
   "lng": 44.2067,
   "title": "홍해/호르무즈 해협 긴장 고조 및 후티 반군 공격, 유가 상승",
   "source": "al-monitor.com / dailyk2.com / khaama.com / oilprice.com / chennaionline.com / n",
   "sources": [
    {
     "url": "https://www.al-monitor.com/originals/2026/12/houthi-strike-kills-60-yemeni-soldiers-across-saudi-border-yemeni-military",
     "domain": "al-monitor.com"
    },
    {
     "url": "https://dailyk2.com/saudi-arabia-intercepts-houthi-missiles-and-drones-amid-rising-tensions/",
     "domain": "dailyk2.com"
    },
    {
     "url": "https://www.khaama.com/saudi-arabia-intercepts-houthi-missiles-riyadh-2/",
     "domain": "khaama.com"
    },
    {
     "url": "https://oilprice.com/Latest-Energy-News/World-News/Oil-Prices-Climb-as-Iran-Intensifies-Attacks-on-Tankers.html",
     "domain": "oilprice.com"
    },
    {
     "url": "https://www.chennaionline.com/news/us-forces-destroy-iranian-drone-in-strait-of-hormuz/",
     "domain": "chennaionline.com"
    },
    {
     "url": "https://news.az/news/oil-prices-rise-on-hormuz-shipping-attacks-saudi-security-threats",
     "domain": "news.az"
    }
   ],
   "region": "중동 (홍해, 호르무즈 해협)",
   "category": "maritime",
   "summary": "홍해 및 호르무즈 해협에서 후티 반군의 공격과 이란의 유조선 공격이 격화되고 있으며, 이는 유가 상승을 유발하고 해상 운송의 불안정성을 높이고 있습니다.",
   "impact_industries": [
    "semiconductor",
    "automotive",
    "consumer",
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 50,
    "automotive": 70,
    "consumer": 60,
    "energy": 90,
    "manufacturing": 80,
    "chemical": 80
   },
   "risk_score": 90,
   "risk_level": "high",
   "prev_score": 90,
   "created_at": "2026-12-01T11:56:05.608765+00:00",
   "insight": {
    "why_it_matters": "세계 주요 해상 운송로인 홍해 및 호르무즈 해협의 불안정성은 글로벌 물류 비용을 증가시키고, 에너지 공급망에 심각한 차질을 초래하여 국제 유가 상승을 부추깁니다.",
    "business_impact": "해상 운송 비용 및 보험료 상승, 운송 지연으로 인한 공급망 차질, 유가 상승에 따른 생산 원가 및 물류 비용 증가, 중동발 원자재 수급 불안정.",
    "recommended_actions": [
     "중동 해상 운송 경로의 위험도 지속 모니터링",
     "대체 운송 경로 및 운송 방식 검토",
     "해상 보험 조건 및 비용 재확인",
     "에너지 및 원자재 재고 수준 점검 및 비축 강화"
    ],
    "confidence": 0.9
   }
  },
  {
   "id": "LIVE-005",
   "lat": 32.0,
   "lng": 53.0,
   "title": "IEA, 유럽 혹독한 겨울 시 에너지 가격 상승 경고",
   "source": "energylivenews.com",
   "sources": [
    {
     "url": "https://www.energylivenews.com/2026/12/01/iea-boss-warns-energy-prices-will-be-even-higher-if-europe-has-harsh-winter/",
     "domain": "energylivenews.com"
    }
   ],
   "region": "유럽",
   "category": "oil_commodity",
   "summary": "국제에너지기구(IEA) 수장이 유럽이 혹독한 겨울을 맞이할 경우 에너지 가격이 더욱 상승할 것이라고 경고했습니다.",
   "impact_industries": [
    "consumer",
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 20,
    "automotive": 30,
    "consumer": 40,
    "energy": 85,
    "manufacturing": 60,
    "chemical": 50
   },
   "risk_score": 85,
   "risk_level": "high",
   "prev_score": 85,
   "created_at": "2026-12-01T11:56:05.608765+00:00",
   "insight": {
    "why_it_matters": "유럽의 에너지 수요 증가는 국제 에너지 시장에 영향을 미쳐 유가 및 가스 가격 상승을 유발하고, 이는 전 세계적인 인플레이션 압력으로 작용할 수 있습니다.",
    "business_impact": "에너지 비용 증가로 인한 생산 원가 상승, 유럽 시장의 소비 위축 가능성, 글로벌 인플레이션 심화에 따른 구매력 감소.",
    "recommended_actions": [
     "에너지 구매 계약 조건 재검토 및 장기적 안정성 확보 방안 모색",
     "에너지 효율 개선 투자 확대",
     "유럽 시장의 소비 동향 및 에너지 정책 변화 주시"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-001",
   "lat": 50.4333,
   "lng": 30.5167,
   "title": "러시아, 우크라이나 에너지 시설 공습",
   "source": "ledburyreporter.co.uk / theglobeandmail.com",
   "sources": [
    {
     "url": "https://www.ledburyreporter.co.uk/news/national/26774582.russian-air-attacks-hit-ukrainian-energy-sites-six-regions/",
     "domain": "ledburyreporter.co.uk"
    },
    {
     "url": "https://www.theglobeandmail.com/world/article-russia-strikes-ukraine-energy-sites/",
     "domain": "theglobeandmail.com"
    }
   ],
   "region": "우크라이나",
   "category": "oil_commodity",
   "summary": "러시아가 우크라이나 여러 지역의 에너지 시설을 공습하여 에너지 공급에 차질이 발생할 수 있습니다.",
   "impact_industries": [
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 20,
    "consumer": 30,
    "energy": 80,
    "manufacturing": 50,
    "chemical": 40
   },
   "risk_score": 80,
   "risk_level": "high",
   "prev_score": 80,
   "created_at": "2026-12-01T11:56:05.608765+00:00",
   "insight": {
    "why_it_matters": "유럽의 에너지 안보에 직접적인 영향을 미치며, 국제 유가 및 가스 가격 변동성을 높일 수 있습니다.",
    "business_impact": "에너지 비용 상승 압력, 유럽 시장의 소비 심리 위축 가능성, 에너지 집약 산업의 생산 비용 증가.",
    "recommended_actions": [
     "에너지 구매 계약 검토 및 대체 공급처 확보 가능성 타진",
     "유럽 시장 동향 및 에너지 가격 변동성 주시",
     "에너지 효율 개선 방안 모색"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-002",
   "lat": 31.4167,
   "lng": 34.3333,
   "title": "엔비디아, 이스라엘 AI 칩 생산 공장",
   "source": "channelnewsasia.com",
   "sources": [
    {
     "url": "https://www.channelnewsasia.com/world/nvidia-ai-factory-israel-chips-6593686",
     "domain": "channelnewsasia.com"
    }
   ],
   "region": "이스라엘",
   "category": "supply_chain",
   "summary": "엔비디아가 이스라엘에 AI 칩 생산 공장을 설립하는 것으로 보이며, 이는 반도체 공급망에 영향을 줄 수 있습니다.",
   "impact_industries": [
    "semiconductor"
   ],
   "industry_scores": {
    "semiconductor": 70,
    "automotive": 20,
    "consumer": 20,
    "energy": 10,
    "manufacturing": 30,
    "chemical": 10
   },
   "risk_score": 70,
   "risk_level": "high",
   "prev_score": 70,
   "created_at": "2026-12-01T11:56:05.608765+00:00",
   "insight": {
    "why_it_matters": "이스라엘 지역의 지정학적 리스크가 반도체 생산 및 공급망에 미칠 잠재적 영향이 있습니다. AI 기술 발전과 관련하여 핵심 부품의 안정적 공급이 중요합니다.",
    "business_impact": "이스라엘 내 생산 시설의 안정성 문제 발생 시 AI 칩 공급 차질 우려, 관련 산업의 생산 계획에 영향.",
    "recommended_actions": [
     "이스라엘 지역의 지정학적 상황 지속 모니터링",
     "AI 칩 공급망 다변화 전략 검토",
     "엔비디아의 생산 계획 및 공급망 정보 확인"
    ],
    "confidence": 0.7
   }
  },
  {
   "id": "LIVE-004",
   "lat": 38.8951,
   "lng": -77.0364,
   "title": "트럼프, 과잉 생산 관세 부과 제안",
   "source": "thenewamerican.com",
   "sources": [
    {
     "url": "https://thenewamerican.com/features/trumps-proposed-excess-capacity-tariffs-taxing-americans-for-the-worlds-productivity/",
     "domain": "thenewamerican.com"
    }
   ],
   "region": "미국",
   "category": "sanctions",
   "summary": "도널드 트럼프 전 대통령이 과잉 생산에 대한 관세 부과를 제안했으며, 이는 국제 무역에 영향을 미칠 수 있습니다.",
   "impact_industries": [
    "semiconductor",
    "automotive",
    "consumer",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 50,
    "automotive": 60,
    "consumer": 60,
    "energy": 20,
    "manufacturing": 70,
    "chemical": 50
   },
   "risk_score": 70,
   "risk_level": "high",
   "prev_score": 70,
   "created_at": "2026-12-01T11:56:05.608765+00:00",
   "insight": {
    "why_it_matters": "미국의 무역 정책 변화는 글로벌 공급망에 큰 혼란을 야기하고, 한국 기업의 대미 수출 전략에 중대한 영향을 미칠 수 있습니다.",
    "business_impact": "대미 수출 제품의 가격 경쟁력 하락, 생산 비용 증가, 공급망 재편 압력, 미국 시장 접근성 저하.",
    "recommended_actions": [
     "미국의 무역 정책 변화 동향 면밀히 주시",
     "관세 부과 시나리오별 대응 전략 수립",
     "생산 기지 다변화 및 공급망 재편 가능성 검토"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-007",
   "lat": 39.9289,
   "lng": 116.388,
   "title": "중국, 국가 안보 이유로 첨단 로봇 수출 통제 강화",
   "source": "winnipegfreepress.com",
   "sources": [
    {
     "url": "https://www.winnipegfreepress.com/arts-and-life/life/sci-tech/2026/12/01/what-to-know-as-china-tightens-export-controls-on-advanced-robots-citing-national-security",
     "domain": "winnipegfreepress.com"
    }
   ],
   "region": "중국",
   "category": "sanctions",
   "summary": "중국이 국가 안보를 이유로 첨단 로봇에 대한 수출 통제를 강화하고 있으며, 이는 관련 산업의 공급망에 영향을 미칠 수 있습니다.",
   "impact_industries": [
    "semiconductor",
    "automotive",
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 50,
    "automotive": 60,
    "consumer": 30,
    "energy": 20,
    "manufacturing": 70,
    "chemical": 20
   },
   "risk_score": 70,
   "risk_level": "high",
   "prev_score": 70,
   "created_at": "2026-12-01T11:56:05.608765+00:00",
   "insight": {
    "why_it_matters": "중국의 첨단 기술 수출 통제는 글로벌 공급망의 불확실성을 높이고, 로봇 및 자동화 기술을 사용하는 한국 기업의 생산 계획에 영향을 줄 수 있습니다.",
    "business_impact": "첨단 로봇 부품 및 완제품 조달의 어려움 증가, 생산 자동화 계획 차질, 대체 공급처 확보를 위한 비용 증가.",
    "recommended_actions": [
     "중국의 수출 통제 품목 및 규제 내용 상세 확인",
     "첨단 로봇 및 부품 공급망 다변화 전략 수립",
     "국내외 대체 기술 및 공급처 발굴"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-003",
   "lat": 38.8951,
   "lng": -77.0364,
   "title": "미국 연방 정부 사이버 보안 사고 발생",
   "source": "fox17.com",
   "sources": [
    {
     "url": "https://fox17.com/news/nation-world/fact-check-team-federal-cyber-incidents-raise-questions-about-government-security-crime",
     "domain": "fox17.com"
    }
   ],
   "region": "미국",
   "category": "cyber",
   "summary": "미국 연방 정부에서 사이버 보안 사고가 발생하여 정부 보안에 대한 의문이 제기되고 있습니다.",
   "impact_industries": [
    "semiconductor",
    "automotive",
    "consumer",
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 40,
    "automotive": 40,
    "consumer": 40,
    "energy": 40,
    "manufacturing": 50,
    "chemical": 40
   },
   "risk_score": 50,
   "risk_level": "medium",
   "prev_score": 50,
   "created_at": "2026-12-01T11:56:05.608765+00:00",
   "insight": {
    "why_it_matters": "정부 기관에 대한 사이버 공격은 민간 부문으로 확산될 수 있으며, 전반적인 사이버 보안 위협 수준을 높일 수 있습니다.",
    "business_impact": "기업의 사이버 보안 강화 필요성 증대, 잠재적 데이터 유출 및 시스템 마비 위험 증가, 관련 보안 투자 비용 상승.",
    "recommended_actions": [
     "기업 내부 사이버 보안 시스템 점검 및 강화",
     "공급망 내 협력사들의 보안 수준 확인",
     "최신 사이버 위협 정보 주시 및 대응 계획 업데이트"
    ],
    "confidence": 0.7
   }
  },
  {
   "id": "LIVE-006",
   "lat": 20.0,
   "lng": 77.0,
   "title": "인도 증시 하락, RBI 금리 인상 우려 및 차익 실현",
   "source": "ibtimes.co.in / ianslive.in",
   "sources": [
    {
     "url": "https://www.ibtimes.co.in/sensex-tumbles-420-points-early-trade-rbi-rate-jitters-profit-booking-derail-market-rally-908822",
     "domain": "ibtimes.co.in"
    },
    {
     "url": "https://ianslive.in/equity-markets-retreat-after-rally-it-shares-drag-in-early-trades--20261201093713",
     "domain": "ianslive.in"
    }
   ],
   "region": "인도",
   "category": "fx_macro",
   "summary": "인도 증시가 인도중앙은행(RBI)의 금리 인상 우려와 차익 실현 매물로 인해 하락했습니다.",
   "impact_industries": [
    "consumer"
   ],
   "industry_scores": {
    "semiconductor": 20,
    "automotive": 30,
    "consumer": 40,
    "energy": 10,
    "manufacturing": 30,
    "chemical": 10
   },
   "risk_score": 40,
   "risk_level": "medium",
   "prev_score": 40,
   "created_at": "2026-12-01T11:56:05.608765+00:00",
   "insight": {
    "why_it_matters": "인도 경제의 불안정성은 아시아 시장 전반의 투자 심리에 영향을 미칠 수 있으며, 인도 시장에 진출한 한국 기업의 사업 환경에 영향을 줄 수 있습니다.",
    "business_impact": "인도 시장 내 투자 및 소비 심리 위축, 환율 변동성 증가, 인도 사업 부문의 수익성 악화 가능성.",
    "recommended_actions": [
     "인도 시장의 금융 및 경제 지표 지속 모니터링",
     "환율 변동에 대한 헤징 전략 검토",
     "인도 사업 계획 재평가"
    ],
    "confidence": 0.6
   }
  }
 ]
};
