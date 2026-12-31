// 자동 생성 파일 (scripts/update_live.py) — 직접 수정하지 마세요
window.LIVE_DATA = {
 "generatedAt": "2026-12-31T03:44:27.566151+00:00",
 "window": {
  "hours": 24,
  "files": 96,
  "until": "2026-12-31T03:45:00+00:00"
 },
 "source": "GDELT 2.0 Events (15분 단위 공개 파일)",
 "model": "gemini-2.5-flash",
 "stats": {
  "matched_events": 436,
  "by_category": {
   "maritime": 196,
   "cyber": 31,
   "fx_macro": 44,
   "sanctions": 63,
   "oil_commodity": 57,
   "supply_chain": 45
  },
  "top_places": [
   "United States",
   "Saudi Arabia",
   "Yemen",
   "India",
   "Iran",
   "Russia",
   "Cuba",
   "China"
  ],
  "candidates": 30
 },
 "events": [
  {
   "id": "LIVE-001",
   "lat": 15.5,
   "lng": 47.5,
   "title": "예멘 후티 반군의 사우디 항구 및 에너지 시설 공격 위협과 해상 물류 차질",
   "source": "arabtimesonline.com / kosovarja-ks.com / middleeasteye.net / article.wn.com / hi",
   "sources": [
    {
     "url": "https://www.arabtimesonline.com/news/us-calls-for-immediate-lifting-of-iran-backed-houthi-siege-on-yemens-taiz-city/",
     "domain": "arabtimesonline.com"
    },
    {
     "url": "https://www.kosovarja-ks.com/en/2026/12/yemens-houthis-claim-attacks-saudi-ports-airport-power-station/",
     "domain": "kosovarja-ks.com"
    },
    {
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/explosion-heard-riyadh-after-houthis-threaten-target-commercial-tower",
     "domain": "middleeasteye.net"
    },
    {
     "url": "https://article.wn.com/view/2026/12/30/Houthis_claim_4_attacks_on_infrastructure_across_Saudi_Arabi/",
     "domain": "article.wn.com"
    },
    {
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemens-houthis-say-they-struck-tanker-saudi-port",
     "domain": "middleeasteye.net"
    },
    {
     "url": "https://www.hindustantimes.com/world-news/us-news/yemens-houthis-say-struck-tanker-at-saudi-port-101798656235709.html",
     "domain": "hindustantimes.com"
    },
    {
     "url": "https://www.al-monitor.com/originals/2026/12/houthis-warn-7-saudi-ports-evacuate-putting-oil-exports-risk",
     "domain": "al-monitor.com"
    }
   ],
   "region": "예멘 및 사우디아라비아",
   "category": "maritime",
   "summary": "예멘 후티 반군이 사우디 항구, 공항, 발전소, 유조선 등을 대상으로 공격을 감행하고 추가 공격 및 대피 경고를 발령하면서 홍해 및 중동 해상 물류와 에너지 수출에 심각한 위협이 발생하고 있습니다.",
   "impact_industries": [
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 20,
    "automotive": 30,
    "consumer": 25,
    "energy": 90,
    "manufacturing": 40,
    "chemical": 50
   },
   "risk_score": 90,
   "risk_level": "high",
   "prev_score": 90,
   "created_at": "2026-12-31T03:44:27.566151+00:00",
   "insight": {
    "why_it_matters": "중동 지역의 해상 물류 및 에너지 공급망 불안정은 유가 변동성을 확대하고 해운 운임 상승을 유발하여 국내 제조 및 에너지 관련 기업의 비용 부담을 가중시킵니다.",
    "business_impact": "원유 및 화학 제품 수송 경로의 우회 가능성이 높아지며, 해상 운송 비용 증가 및 에너지 수급 차질 리스크가 증대됩니다.",
    "recommended_actions": [
     "중동 항로를 이용하는 선박의 실시간 운항 상황 및 보안 위협 모니터링",
     "에너지 및 원자재 수급 대체선 검토 및 안전 재고 확보",
     "유가 상승에 따른 물류비 및 원가 변동 시나리오 점검"
    ],
    "confidence": 0.95
   }
  },
  {
   "id": "LIVE-003",
   "lat": 39.9289,
   "lng": 116.388,
   "title": "미·중 반도체 규제 심화 및 대만 관련 공급망 리스크",
   "source": "thenextweb.com / fool.com",
   "sources": [
    {
     "url": "https://thenextweb.com/news/china-retaliation-us-chip-law-early-warning-taiwan",
     "domain": "thenextweb.com"
    },
    {
     "url": "https://www.fool.com/investing/2026/12/30/i-m-calling-it-nvidia-will-be-a-very-different-stock-after-jan-3-2027-for-1-reason/?source=iedfolrf0000001",
     "domain": "fool.com"
    }
   ],
   "region": "중국",
   "category": "sanctions",
   "summary": "미국의 반도체 관련 법안 및 규제에 대응하여 중국의 보복 조치 가능성이 제기되고 있으며, 주요 반도체 기업의 주가 및 공급망에 영향을 미치는 지표들이 변동하고 있습니다.",
   "impact_industries": [
    "semiconductor",
    "automotive",
    "consumer",
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 90,
    "automotive": 70,
    "consumer": 40,
    "energy": 10,
    "manufacturing": 60,
    "chemical": 30
   },
   "risk_score": 90,
   "risk_level": "high",
   "prev_score": 90,
   "created_at": "2026-12-31T03:44:27.566151+00:00",
   "insight": {
    "why_it_matters": "미중 반도체 갈등은 글로벌 IT 및 전장 부품 공급망의 안정성을 흔들며, 국내 IT 및 자동차 산업의 핵심 부품 수급에 직접적인 타격을 줄 수 있습니다.",
    "business_impact": "반도체 및 관련 첨단 부품의 조달 차질, 가격 변동성 확대 및 중국 내 생산 시설 운영 리스크가 증가합니다.",
    "recommended_actions": [
     "핵심 반도체 및 전자 부품 재고 수준 점검 및 장기 계약 현황 파악",
     "미·중 무역 규제 변화에 따른 대체 소싱처 다변화 전략 수립",
     "전장 및 IT 제조 부문의 공급망 취약점 분석"
    ],
    "confidence": 0.85
   }
  },
  {
   "id": "LIVE-002",
   "lat": 46.4639,
   "lng": 30.7386,
   "title": "우크라이나 에너지 시설 타격 및 유럽의 러시아산 LNG 제재·공급 부족",
   "source": "winnipegfreepress.com / bignewsnetwork.com / peakoil.com",
   "sources": [
    {
     "url": "https://www.winnipegfreepress.com/world/2026/12/30/russia-hits-ukrainian-military-and-energy-sites-ahead-of-pow-swap-and-brief-ceasefire",
     "domain": "winnipegfreepress.com"
    },
    {
     "url": "http://www.bignewsnetwork.com/news/279534154/zelenskyy-calls-for-more-air-defence-tougher-sanctions-after-massive-russian-attack-on-ukraine",
     "domain": "bignewsnetwork.com"
    },
    {
     "url": "https://peakoil.com/publicpolicy/europes-russian-lng-ban-arrives-with-gas-storage-at-five-year-low",
     "domain": "peakoil.com"
    }
   ],
   "region": "우크라이나 및 러시아",
   "category": "oil_commodity",
   "summary": "러시아의 우크라이나 군사 및 에너지 시설 대규모 공격과 함께 유럽의 러시아산 LNG 금지 조치 및 가스 재고 부족이 겹치면서 글로벌 에너지 시장의 불확실성이 커지고 있습니다.",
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
   "created_at": "2026-12-31T03:44:27.566151+00:00",
   "insight": {
    "why_it_matters": "유럽의 에너지 수급 불안은 글로벌 가스 및 에너지가격 전반에 영향을 미쳐 화학 및 제조업의 투입 원가 상승으로 이어집니다.",
    "business_impact": "글로벌 에너지 가격 변동성 확대에 따른 제조 원가 상승 압박 및 유럽 향 수출 기업의 경영 환경 악화 우려가 있습니다.",
    "recommended_actions": [
     "유럽 지역 에너지 수급 현황 및 가스 가격 추이 모니터링",
     "화학 및 에너지 집약적 제조 공정의 에너지 효율화 방안 점검",
     "원자재 가격 변동에 따른 계약 조건 및 단가 조정 가능성 검토"
    ],
    "confidence": 0.9
   }
  },
  {
   "id": "LIVE-005",
   "lat": 9.08333,
   "lng": 7.53333,
   "title": "짐바브웨 리튬 수출 금지 조치 및 가공 정책 강화",
   "source": "riotimesonline.com",
   "sources": [
    {
     "url": "https://www.riotimesonline.com/zimbabwe-lithium-export-ban-2027-processing/",
     "domain": "riotimesonline.com"
    }
   ],
   "region": "나이지리아 및 아프리카",
   "category": "sanctions",
   "summary": "배터리 핵심 광물인 리튬과 관련하여 짐바브웨 등의 수출 금지 및 국내 가공 의무화 정책이 추진되면서 광물 공급망에 차질이 발생하고 있습니다.",
   "impact_industries": [
    "automotive",
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 20,
    "automotive": 80,
    "consumer": 30,
    "energy": 60,
    "manufacturing": 70,
    "chemical": 85
   },
   "risk_score": 85,
   "risk_level": "high",
   "prev_score": 85,
   "created_at": "2026-12-31T03:44:27.566151+00:00",
   "insight": {
    "why_it_matters": "배터리 및 화학 소재의 필수 원료인 리튬의 원산지 규제는 전기차 및 배터리 관련 제조 기업의 원료 수급 계획에 차질을 빚게 합니다.",
    "business_impact": "배터리 원료 확보 경쟁 심화 및 원가 상승으로 이어져 관련 제조업계의 수익성 악화 우려가 있습니다.",
    "recommended_actions": [
     "배터리 및 화학 소재 원료 공급망의 국가별 의존도 분석",
     "아프리카 외 대체 리튬 광산 및 정제업체와의 파트너십 검토",
     "원자재 재고 비축 확대 방안 수립"
    ],
    "confidence": 0.85
   }
  },
  {
   "id": "LIVE-004",
   "lat": 35.0,
   "lng": 105.0,
   "title": "야말 LNG 수출 둔화 및 수입 규제 임박",
   "source": "rigzone.com",
   "sources": [
    {
     "url": "https://www.rigzone.com/news/wire/yamal_lng_exports_appear_to_slow_ahead_of_import_ban-30-dec-2026-185438-article/",
     "domain": "rigzone.com"
    }
   ],
   "region": "중국 및 러시아",
   "category": "oil_commodity",
   "summary": "야말 LNG 수출이 특정 수입 금지 시점을 앞두고 속도가 느려지는 등 에너지 물류 흐름에 변화가 감지되고 있습니다.",
   "impact_industries": [
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 15,
    "consumer": 20,
    "energy": 75,
    "manufacturing": 50,
    "chemical": 60
   },
   "risk_score": 75,
   "risk_level": "high",
   "prev_score": 75,
   "created_at": "2026-12-31T03:44:27.566151+00:00",
   "insight": {
    "why_it_matters": "특정 지역의 LNG 수출입 제약은 아시아를 포함한 글로벌 LNG 현물 가격에 영향을 미쳐 에너지 다소비 산업의 비용 부담을 가중시킵니다.",
    "business_impact": "LNG 등 가스 관련 에너지 조달 비용 상승 가능성 및 장기 계약 물량의 안정성 점검이 필요합니다.",
    "recommended_actions": [
     "LNG 및 가스 공급 계약 조건 재확인",
     "대체 에너지원 확보 방안 검토",
     "에너지 비용 변동에 따른 예산 영향 분석"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-007",
   "lat": 51.5,
   "lng": 10.5,
   "title": "필리핀의 독일 및 캘리포니아산 가금류 수입 금지",
   "source": "philstar.com",
   "sources": [
    {
     "url": "https://www.philstar.com/business/2026/12/31/2580026/philippine-bans-poultry-imports-germany-california",
     "domain": "philstar.com"
    }
   ],
   "region": "독일",
   "category": "sanctions",
   "summary": "필리핀 정부가 독일과 캘리포니아 등 주요 지역의 가금류 수입을 금지하면서 국가간 검역 및 농축산물 교역에 제동이 걸렸습니다.",
   "impact_industries": [
    "consumer"
   ],
   "industry_scores": {
    "semiconductor": 0,
    "automotive": 0,
    "consumer": 45,
    "energy": 0,
    "manufacturing": 10,
    "chemical": 10
   },
   "risk_score": 45,
   "risk_level": "medium",
   "prev_score": 45,
   "created_at": "2026-12-31T03:44:27.566151+00:00",
   "insight": {
    "why_it_matters": "식품 및 소비재 관련 국가 간 수입 금지 조치는 글로벌 식품 원료 수급 및 관련 소비재 기업의 글로벌 공급망 관리에 영향을 미칩니다.",
    "business_impact": "식품 및 소비재 관련 기업의 대체 원료 소싱 및 수출입 다변화 필요성이 증대됩니다.",
    "recommended_actions": [
     "해외 식품 및 농축산물 원료 공급처의 검역 규제 모니터링",
     "대체 원산지 발굴 및 공급망 다변화 검토"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-006",
   "lat": 11.3069,
   "lng": 48.5857,
   "title": "소말리아 해역 어선 피랍 및 해상 해적 위협 경고",
   "source": "maritime-executive.com",
   "sources": [
    {
     "url": "https://maritime-executive.com/article/new-piracy-warning-off-somalia-after-fishing-vessel-is-seized",
     "domain": "maritime-executive.com"
    }
   ],
   "region": "소말리아",
   "category": "maritime",
   "summary": "소말리아 해역에서 선박 피랍 사건이 발생하며 새로운 해적 경고가 발령되어 해당 해역을 지나는 선박들의 안전이 위협받고 있습니다.",
   "impact_industries": [
    "energy"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 20,
    "consumer": 20,
    "energy": 40,
    "manufacturing": 30,
    "chemical": 30
   },
   "risk_score": 40,
   "risk_level": "medium",
   "prev_score": 40,
   "created_at": "2026-12-31T03:44:27.566151+00:00",
   "insight": {
    "why_it_matters": "아프리카 동부 해역의 해적 활동 재개는 아시아-유럽 간 해상 운송 경로의 안전을 위협하고 보험료 상승을 초래합니다.",
    "business_impact": "해상 화물 운송 기간 지연 및 해상 보험료 인상 가능성이 존재합니다.",
    "recommended_actions": [
     "소말리아 및 아프리카 동부 해역 항해 선박의 보안 지침 준수 여부 확인",
     "해상 운송 보험 계약 조건 및 리스크 보장 범위 점검"
    ],
    "confidence": 0.8
   }
  }
 ]
};
