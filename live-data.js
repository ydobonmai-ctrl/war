// 자동 생성 파일 (scripts/update_live.py) — 직접 수정하지 마세요
window.LIVE_DATA = {
 "generatedAt": "2026-12-23T03:23:11.565957+00:00",
 "window": {
  "hours": 24,
  "files": 92,
  "until": "2026-12-23T03:30:00+00:00"
 },
 "source": "GDELT 2.0 Events (15분 단위 공개 파일)",
 "model": "gemini-2.5-flash",
 "stats": {
  "matched_events": 493,
  "by_category": {
   "oil_commodity": 48,
   "fx_macro": 37,
   "cyber": 31,
   "supply_chain": 94,
   "maritime": 194,
   "sanctions": 89
  },
  "top_places": [
   "United States",
   "Iran",
   "Yemen",
   "Saudi Arabia",
   "India",
   "China",
   "Ghana",
   "Lebanon"
  ],
  "candidates": 30
 },
 "events": [
  {
   "id": "LIVE-001",
   "lat": 36.17,
   "lng": -119.746,
   "title": "미국의 대중국 AI 반도체 수출 통제 강화 및 관련 공급망 위협",
   "source": "ksat.com / inquisitr.com",
   "sources": [
    {
     "url": "https://www.ksat.com/business/2026/12/22/a-200m-nvidia-chip-heist-exposes-a-growing-weak-link-in-the-ai-supply-chain/",
     "domain": "ksat.com"
    },
    {
     "url": "https://www.inquisitr.com/nvidia-chips-iranian-drones-us-forces/",
     "domain": "inquisitr.com"
    }
   ],
   "region": "미국, 중국",
   "category": "supply_chain",
   "summary": "미국의 AI 칩 수출 통제 강화에 대해 중국과 유럽연합이 비판하고 있으며, 캘리포니아 등지에서는 AI 칩 절도 사건이 발생하는 등 첨단 반도체 공급망의 취약성이 노출됨.",
   "impact_industries": [
    "semiconductor",
    "automotive",
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 95,
    "automotive": 40,
    "consumer": 30,
    "energy": 20,
    "manufacturing": 50,
    "chemical": 10
   },
   "risk_score": 95,
   "risk_level": "high",
   "prev_score": 95,
   "created_at": "2026-12-23T03:23:11.565957+00:00",
   "insight": {
    "why_it_matters": "AI 및 첨단 반도체 공급망에 대한 규제 강화와 물리적 보안 취약성은 국내 반도체 및 관련 IT 제조업체의 조달 계획에 직접적인 차질을 초래할 수 있음.",
    "business_impact": "고성능 반도체 수급 불안정성 증대 및 규제 리스크로 인한 비용 상승 가능성",
    "recommended_actions": [
     "첨단 AI 반도체 재고 현황 점검",
     "미국의 대중국 수출 통제 규제 변화 모니터링",
     "물류 창고 및 공급망 보안 체계 강화"
    ],
    "confidence": 0.85
   }
  },
  {
   "id": "LIVE-003",
   "lat": 31.4167,
   "lng": 34.3333,
   "title": "중동 분격 격화로 인한 국제 유가 급등",
   "source": "rte.ie",
   "sources": [
    {
     "url": "https://www.rte.ie/news/business/2026/1222/1603830-oil-prices-jump-3-on-escalating-middle-east-attacks/",
     "domain": "rte.ie"
    }
   ],
   "region": "중동, 이스라엘",
   "category": "oil_commodity",
   "summary": "중동 지역의 무력 충돌 격화 소식에 따라 국제 유가가 단기 급등세를 기록함.",
   "impact_industries": [
    "automotive",
    "consumer",
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 20,
    "automotive": 50,
    "consumer": 60,
    "energy": 95,
    "manufacturing": 80,
    "chemical": 85
   },
   "risk_score": 95,
   "risk_level": "high",
   "prev_score": 95,
   "created_at": "2026-12-23T03:23:11.565957+00:00",
   "insight": {
    "why_it_matters": "유가 상승은 제조원가 전반에 직접적인 영향을 미치며, 특히 석유화학 및 에너지 집약적 제조 산업의 수익성을 압박함.",
    "business_impact": "제조 원가 상승 및 완제품 가격 경쟁력 약화 우려",
    "recommended_actions": [
     "원유 및 에너지 가격 변동에 따른 원가 구조 시뮬레이션",
     "에너지 효율화 및 비용 절감 방안 점검",
     "주요 원자재 계약 조건 및 가격 연동제 검토"
    ],
    "confidence": 0.85
   }
  },
  {
   "id": "LIVE-002",
   "lat": 24.3,
   "lng": 82.3,
   "title": "오만만 및 호르무즈 해협 유조선 피격 및 중동 해상 물류 위기",
   "source": "austinglobe.com / freepressjournal.in / islamicinvitationturkey.com / en.apa.az",
   "sources": [
    {
     "url": "http://www.austinglobe.com/news/279519315/liberia-flagged-tanker-carrying-two-indian-seafarers-hit-by-projectile-in-gulf-of-oman-crew-safe-shipping-minister",
     "domain": "austinglobe.com"
    },
    {
     "url": "https://www.freepressjournal.in/world/3-tankers-carrying-indian-seafarers-hit-by-projectiles-in-gulf-waters-india-closely-monitors-situation-amid-maritime-security-concerns",
     "domain": "freepressjournal.in"
    },
    {
     "url": "https://www.islamicinvitationturkey.com/us-drone-shot-down-as-tanker-accused-of-violations-catches-fire-in-strait-of-hormuz/",
     "domain": "islamicinvitationturkey.com"
    },
    {
     "url": "https://en.apa.az/asia/irgc-explosions-reported-aboard-four-oil-tankers-in-strait-of-hormuz-543813",
     "domain": "en.apa.az"
    }
   ],
   "region": "중동, 인도, 오만만",
   "category": "maritime",
   "summary": "호르무즈 해협과 오만만 일대에서 유조선 및 화물선이 피격되는 사건이 연이어 발생하며 해상 물류 보안 우려가 급증하고 인도 등이 상황을 예의주시함.",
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
    "manufacturing": 60,
    "chemical": 70
   },
   "risk_score": 90,
   "risk_level": "high",
   "prev_score": 90,
   "created_at": "2026-12-23T03:23:11.565957+00:00",
   "insight": {
    "why_it_matters": "중동 해상 교통 요충지의 안보 불안은 원유 및 주요 원자재 수송 경로를 차단하거나 지연시켜 에너지 가격 변동성을 극대화함.",
    "business_impact": "유가 상승에 따른 에너지 및 석유화학 원료 비용 부담 증가와 해상 운송 지연",
    "recommended_actions": [
     "중동 경유 해상 운송 노선 안전성 재검토",
     "대체 원유 및 원자재 조달선 확보 방안 검토",
     "에너지 및 물류 비용 상승에 따른 리스크 관리 계획 수립"
    ],
    "confidence": 0.9
   }
  },
  {
   "id": "LIVE-004",
   "lat": 0,
   "lng": 0,
   "title": "세르비아 폭발물 공장 폭발 사고와 사보타주 우려",
   "source": "foxnews.com",
   "sources": [
    {
     "url": "https://www.foxnews.com/world/deadly-blast-serbian-explosives-factory-raises-fears-russian-sabotage",
     "domain": "foxnews.com"
    }
   ],
   "region": "세르비아",
   "category": "supply_chain",
   "summary": "세르비아의 한 폭발물 제조 공장에서 치명적인 폭발 사고가 발생하여 러시아의 사보타주 가능성에 대한 우려가 제기됨.",
   "impact_industries": [
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 20,
    "consumer": 10,
    "energy": 30,
    "manufacturing": 70,
    "chemical": 80
   },
   "risk_score": 80,
   "risk_level": "high",
   "prev_score": 80,
   "created_at": "2026-12-23T03:23:11.565957+00:00",
   "insight": {
    "why_it_matters": "유럽 내 핵심 화학 및 폭발물 관련 제조 시설의 사고는 특정 산업 소재의 글로벌 공급 차질로 이어질 수 있음.",
    "business_impact": "유럽발 특정 화학 소재 및 관련 부품의 공급 지연 가능성",
    "recommended_actions": [
     "유럽 지역 주요 화학 소재 공급처 다변화 현황 점검",
     "대체 공급선 리스트 확보 및 재고 수준 확인"
    ],
    "confidence": 0.7
   }
  },
  {
   "id": "LIVE-005",
   "lat": 25.5333,
   "lng": 88.1333,
   "title": "인도 철강 공장 가스 누출 사고 발생",
   "source": "ianslive.in",
   "sources": [
    {
     "url": "https://ianslive.in/four-killed-in-gas-leak-at-steel-factory-in-bengas-durgapur--20261222234821",
     "domain": "ianslive.in"
    }
   ],
   "region": "인도",
   "category": "supply_chain",
   "summary": "인도 두르가푸르의 철강 공장에서 가스 누출 사고가 발생해 인명 피해와 함께 조업 차질이 발생함.",
   "impact_industries": [
    "automotive",
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 0,
    "automotive": 40,
    "consumer": 10,
    "energy": 20,
    "manufacturing": 75,
    "chemical": 30
   },
   "risk_score": 75,
   "risk_level": "high",
   "prev_score": 75,
   "created_at": "2026-12-23T03:23:11.565957+00:00",
   "insight": {
    "why_it_matters": "철강 등 기초 소재 생산 시설의 사고는 자동차 및 일반 제조업의 원자재 수급에 단기적인 병목 현상을 유발할 수 있음.",
    "business_impact": "기초 금속 및 철강 소재 가격 변동성 및 수급 지연 가능성",
    "recommended_actions": [
     "인도 및 아시아 지역 철강 및 기초 소재 조달선 모니터링",
     "안전 사고에 따른 공급망 영향 평가"
    ],
    "confidence": 0.75
   }
  },
  {
   "id": "LIVE-006",
   "lat": 40.1811,
   "lng": 44.5136,
   "title": "러시아 제재 여파로 인한 아르메니아 농산물 수출 급감",
   "source": "mirrorspectator.com",
   "sources": [
    {
     "url": "https://mirrorspectator.com/2026/12/22/armenian-agricultural-exports-tumble-after-russian-sanctions/",
     "domain": "mirrorspectator.com"
    }
   ],
   "region": "아르메니아, 러시아",
   "category": "sanctions",
   "summary": "대러시아 제재의 여파로 아르메니아의 농산물 등 수출이 큰 타격을 입고 급감함.",
   "impact_industries": [
    "consumer"
   ],
   "industry_scores": {
    "semiconductor": 0,
    "automotive": 0,
    "consumer": 40,
    "energy": 10,
    "manufacturing": 20,
    "chemical": 10
   },
   "risk_score": 40,
   "risk_level": "medium",
   "prev_score": 40,
   "created_at": "2026-12-23T03:23:11.565957+00:00",
   "insight": {
    "why_it_matters": "제재 조치의 확산은 인접 국가들의 경제 구조와 특정 품목의 교역 흐름을 변화시켜 간접적인 공급망 변동을 야기함.",
    "business_impact": "유럽 및 CIS 지역 농산물 및 관련 가공식품 공급망의 간접적 변동",
    "recommended_actions": [
     "CIS 지역 연계 원료 수급 현황 파악",
     "대체 농수산물 조달 경로 검토"
    ],
    "confidence": 0.7
   }
  }
 ]
};
