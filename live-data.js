// 자동 생성 파일 (scripts/update_live.py) — 직접 수정하지 마세요
window.LIVE_DATA = {
 "generatedAt": "2026-12-22T03:57:42.113951+00:00",
 "window": {
  "hours": 24,
  "files": 96,
  "until": "2026-12-22T04:00:00+00:00"
 },
 "source": "GDELT 2.0 Events (15분 단위 공개 파일)",
 "model": "gemini-2.5-flash",
 "stats": {
  "matched_events": 593,
  "by_category": {
   "sanctions": 94,
   "fx_macro": 57,
   "oil_commodity": 57,
   "supply_chain": 68,
   "maritime": 278,
   "cyber": 39
  },
  "top_places": [
   "United States",
   "Saudi Arabia",
   "Iran",
   "China",
   "Lebanon",
   "Yemen",
   "Israel",
   "India"
  ],
  "candidates": 30
 },
 "events": [
  {
   "id": "LIVE-001",
   "lat": 39.9289,
   "lng": 116.388,
   "title": "미국 의회, 중국 대상 엔비디아 AI 반도체 수출 통제 강화 법안 추진",
   "source": "knau.org / straitstimes.com / ghanamma.com / bostonglobe.com / news.az",
   "sources": [
    {
     "url": "https://www.knau.org/npr-news/2026-12-21/congress-just-made-it-harder-to-sell-nvidia-chips-to-china-heres-whats-in-the-bill",
     "domain": "knau.org"
    },
    {
     "url": "https://www.straitstimes.com/world/united-states/how-a-new-us-bill-aims-to-limit-chip-access-for-chinas-ai-giants",
     "domain": "straitstimes.com"
    },
    {
     "url": "https://www.ghanamma.com/2026/12/21/us-congress-passes-ai-chip-export-restrictions-in-wake-of-nvidia-scandal-5/",
     "domain": "ghanamma.com"
    },
    {
     "url": "https://www.bostonglobe.com/2026/12/21/nation/nvidia-ai-export-controls-house-bill/",
     "domain": "bostonglobe.com"
    },
    {
     "url": "https://news.az/news/how-could-new-us-chip-export-restrictions-reshape-the-global-technology-rivalry",
     "domain": "news.az"
    }
   ],
   "region": "중국",
   "category": "sanctions",
   "summary": "미국 의회가 중국의 AI 기술 발전과 엔비디아 칩 접근을 제한하기 위한 새로운 수출 통제 법안을 추진하며 관련 규제를 강화하고 있습니다.",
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
    "energy": 30,
    "manufacturing": 70,
    "chemical": 20
   },
   "risk_score": 95,
   "risk_level": "high",
   "prev_score": 95,
   "created_at": "2026-12-22T03:57:42.113951+00:00",
   "insight": {
    "why_it_matters": "미·중 기술 패권 경쟁 심화로 인해 반도체 및 첨단 제조 공급망 전반에 불확실성이 증대되고 있습니다.",
    "business_impact": "국내 반도체 및 연관 제조 기업은 대중국 수출 제한 조치 확대에 따른 공급망 재편과 대체재 확보 전략 수립이 필요합니다.",
    "recommended_actions": [
     "미국의 대중국 반도체 수출 통제 법안의 구체적인 제재 범위 모니터링",
     "자사 공급망 내 대중국 의존도 및 고성능 반도체 포함 여부 점검",
     "대체 공급처 및 우회 수출 리스크에 대한 컴플라이언스 검토"
    ],
    "confidence": 0.95
   }
  },
  {
   "id": "LIVE-002",
   "lat": 15.5,
   "lng": 47.5,
   "title": "사우디아라비아 지잔항 후티 반군 공격으로 인명 피해 발생",
   "source": "geo.tv / maritime-executive.com",
   "sources": [
    {
     "url": "https://www.geo.tv/latest/696021-pakistan-strongly-condemns-houthi-attack-on-saudi-arabias-jazan-port",
     "domain": "geo.tv"
    },
    {
     "url": "https://maritime-executive.com/article/houthi-strike-kills-one-worker-at-saudi-port-of-jazan",
     "domain": "maritime-executive.com"
    }
   ],
   "region": "사우디아라비아",
   "category": "maritime",
   "summary": "사우디아라비아 지잔항이 후티 반군의 공격을 받아 인명 피해가 발생하면서 중동 지역 해상 물류 및 에너지 운송 라인의 리스크가 고조되고 있습니다.",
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
    "manufacturing": 50,
    "chemical": 60
   },
   "risk_score": 85,
   "risk_level": "high",
   "prev_score": 85,
   "created_at": "2026-12-22T03:57:42.113951+00:00",
   "insight": {
    "why_it_matters": "중동 지역의 지정학적 긴장 고조는 원유 및 화학 제품 운송 항로의 안전성을 위협하여 에너지 가격 변동성을 높일 수 있습니다.",
    "business_impact": "중동발 에너지 수급 및 해상 운송 차질 가능성에 대비하여 원자재 및 연료비 변동 리스크 관리가 요구됩니다.",
    "recommended_actions": [
     "지잔항 및 인근 해역을 경유하는 물류 선박의 안전 현황 실시간 확인",
     "중동 지정학적 리스크에 따른 원유 및 에너지 수급 시나리오 점검",
     "대체 항로 및 비상 운송 계획 수립 여부 검토"
    ],
    "confidence": 0.9
   }
  },
  {
   "id": "LIVE-006",
   "lat": 0,
   "lng": 0,
   "title": "코스트코, 트럼프 관세 환급 이후 가격 인하 단행",
   "source": "kiplinger.com",
   "sources": [
    {
     "url": "https://www.kiplinger.com/taxes/costco-cuts-prices-after-receiving-trump-tariff-refunds",
     "domain": "kiplinger.com"
    }
   ],
   "region": "미국",
   "category": "sanctions",
   "summary": "대형 유통업체 코스트코가 관세 환급금을 수령한 후 일부 상품의 가격을 인하하며 소비재 시장에 영향을 미치고 있습니다.",
   "impact_industries": [
    "consumer",
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 30,
    "consumer": 85,
    "energy": 10,
    "manufacturing": 50,
    "chemical": 20
   },
   "risk_score": 85,
   "risk_level": "high",
   "prev_score": 85,
   "created_at": "2026-12-22T03:57:42.113951+00:00",
   "insight": {
    "why_it_matters": "관세 정책 변화와 환급 여부가 유통 마진 및 소비재 가격 책정에 직접적인 파급 효과를 미칩니다.",
    "business_impact": "대미 수출 중심의 소비재 기업들은 관세 환급 및 현지 가격 경쟁력 변화에 따른 마케팅 및 공급 전략 조율이 필요합니다.",
    "recommended_actions": [
     "미국 관세 정책 변화 및 주요 유통사 가격 정책 모니터링",
     "대미 소비재 수출 기업의 가격 경쟁력 및 마진 구조 재점검"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-004",
   "lat": 39.828175,
   "lng": -98.5795,
   "title": "미국 희토류 기업 디폴트 위험 경고 및 캐나다 리튬 기업 거래 정지",
   "source": "seekingalpha.com / westcentralonline.com",
   "sources": [
    {
     "url": "https://seekingalpha.com/news/4685508-usa-rare-earth-warns-of-default-risk-on-1_6b-government-package",
     "domain": "seekingalpha.com"
    },
    {
     "url": "https://westcentralonline.com/articles/alberta-securities-commission-extends-trading-ban-against-lithium-company-and-two-individuals",
     "domain": "westcentralonline.com"
    }
   ],
   "region": "미국",
   "category": "supply_chain",
   "summary": "미국의 희토류 관련 기업이 정부 지원 패키지와 관련해 채무 불이행 위험을 경고하고, 캐나다에서는 리튬 관련 기업에 대한 규제 당국의 거래 정지 조치가 연장되었습니다.",
   "impact_industries": [
    "automotive",
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 30,
    "automotive": 70,
    "consumer": 20,
    "energy": 60,
    "manufacturing": 80,
    "chemical": 75
   },
   "risk_score": 80,
   "risk_level": "high",
   "prev_score": 80,
   "created_at": "2026-12-22T03:57:42.113951+00:00",
   "insight": {
    "why_it_matters": "배터리 및 핵심 광물 공급망의 주요 플레이어들이 재무 및 규제 리스크에 직면하면서 원자재 수급 불안이 가중되고 있습니다.",
    "business_impact": "자동차 및 배터리 제조 기업의 핵심 원자재 조달 비용 상승 및 공급망 다변화 압박이 커집니다.",
    "recommended_actions": [
     "배터리 및 희토류 등 핵심 광물 공급선 재무 건전성 및 계약 현황 점검",
     "대체 원자재 공급처 확보를 위한 다변화 전략 검토",
     "원자재 가격 변동에 따른 리스크 헤지 방안 마련"
    ],
    "confidence": 0.85
   }
  },
  {
   "id": "LIVE-005",
   "lat": 8.0,
   "lng": -2.0,
   "title": "가나, 육상 탐사 확대를 위해 신규 볼타이아 원유 블록 4곳 배분",
   "source": "ghanamma.com",
   "sources": [
    {
     "url": "https://www.ghanamma.com/2026/12/22/ghana-hands-out-four-new-voltaian-oil-blocks-as-onshore-search-widens-4/",
     "domain": "ghanamma.com"
    }
   ],
   "region": "가나",
   "category": "oil_commodity",
   "summary": "가나 정부가 육상 원유 탐사를 확대하기 위해 새로운 유전 블록 4곳을 민간에 배분하며 에너지 자원 개발을 추진하고 있습니다.",
   "impact_industries": [
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 20,
    "consumer": 20,
    "energy": 70,
    "manufacturing": 40,
    "chemical": 50
   },
   "risk_score": 70,
   "risk_level": "high",
   "prev_score": 70,
   "created_at": "2026-12-22T03:57:42.113951+00:00",
   "insight": {
    "why_it_matters": "아프리카 지역의 신규 에너지 개발은 장기적인 글로벌 에너지 공급 다변화에 영향을 미칠 수 있습니다.",
    "business_impact": "아프리카 원유 및 에너지 시장의 변화 추이를 모니터링하여 중장기 자원 조달 포트폴리오에 반영해야 합니다.",
    "recommended_actions": [
     "서아프리카 지역 에너지 자원 개발 동향 파악",
     "글로벌 원유 수급 지도 변화에 따른 에너지 비용 변동성 주시"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-007",
   "lat": 60.0,
   "lng": 100.0,
   "title": "파키스탄 기업 포함 47개 실체 미국 수출 블랙리스트 추가",
   "source": "tribune.com.pk",
   "sources": [
    {
     "url": "https://tribune.com.pk/story/2646722/pakistani-firm-among-47-entities-individuals-added-to-us-export-blacklist",
     "domain": "tribune.com.pk"
    }
   ],
   "region": "러시아",
   "category": "sanctions",
   "summary": "미국 정부가 파키스탄 기업을 포함하여 다수의 글로벌 실체를 수출 블랙리스트(제재 명단)에 추가하며 제재망을 넓히고 있습니다.",
   "impact_industries": [
    "semiconductor",
    "automotive",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 50,
    "automotive": 40,
    "consumer": 20,
    "energy": 30,
    "manufacturing": 70,
    "chemical": 40
   },
   "risk_score": 70,
   "risk_level": "high",
   "prev_score": 70,
   "created_at": "2026-12-22T03:57:42.113951+00:00",
   "insight": {
    "why_it_matters": "미국의 대외 제재 대상이 확대됨에 따라 글로벌 공급망 연계 기업들의 세컨더리 제재 리스크가 증가합니다.",
    "business_impact": "글로벌 협력사 및 거래처 중 신규 제재 명단에 포함된 곳이 있는지 확인하고 우회 거래 위험을 차단해야 합니다.",
    "recommended_actions": [
     "미국 수출 블랙리스트 신규 추가 명단과 자사 거래처 대조 작업 실시",
     "글로벌 공급망 컴플라이언스 스크리닝 프로세스 강화"
    ],
    "confidence": 0.85
   }
  },
  {
   "id": "LIVE-003",
   "lat": -25.0,
   "lng": 135.0,
   "title": "호주, 연말 휴가철 앞두고 대규모 사이버 공격 경보 발령",
   "source": "dailymail.com / perthnow.com.au",
   "sources": [
    {
     "url": "https://www.dailymail.com/news/article-16387225/albanese-cyber-attack-national-cabinet-woolworths.html",
     "domain": "dailymail.com"
    },
    {
     "url": "https://www.perthnow.com.au/news/technology/tony-burke-warns-holiday-staffing-levels-raise-risk-of-crippling-australian-cyber-attacks-c-23329529",
     "domain": "perthnow.com.au"
    }
   ],
   "region": "호주",
   "category": "cyber",
   "summary": "호주 정부가 연말 휴가철 인력 공백기를 틈탄 대규모 사이버 공격 위험을 경고하며 국가 차원의 대비를 촉구하고 있습니다.",
   "impact_industries": [
    "semiconductor",
    "automotive",
    "consumer",
    "energy",
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 40,
    "automotive": 40,
    "consumer": 60,
    "energy": 50,
    "manufacturing": 50,
    "chemical": 30
   },
   "risk_score": 60,
   "risk_level": "medium",
   "prev_score": 60,
   "created_at": "2026-12-22T03:57:42.113951+00:00",
   "insight": {
    "why_it_matters": "글로벌 사업장을 둔 기업의 경우 취약 시간대 사이버 보안 리스크가 증가하여 운영 중단 사태로 이어질 수 있습니다.",
    "business_impact": "호주 및 오세아니아 지역에 진출한 제조 및 소비재 기업의 IT 인프라와 공급망 데이터 관리 시스템에 대한 위협이 커집니다.",
    "recommended_actions": [
     "휴가철 대비 호주 현지 법인 및 파트너사의 IT 보안 시스템 점검",
     "핵심 공급망 데이터에 대한 백업 및 비상 대응 체계 가동",
     "임직원 대상 피싱 및 보안 수칙 교육 강화"
    ],
    "confidence": 0.85
   }
  }
 ]
};
