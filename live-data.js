// 자동 생성 파일 (scripts/update_live.py) — 직접 수정하지 마세요
window.LIVE_DATA = {
 "generatedAt": "2026-12-15T16:51:49.472932+00:00",
 "window": {
  "hours": 24,
  "files": 95,
  "until": "2026-12-15T16:45:00+00:00"
 },
 "source": "GDELT 2.0 Events (15분 단위 공개 파일)",
 "model": "gemini-2.5-flash-lite",
 "stats": {
  "matched_events": 471,
  "by_category": {
   "sanctions": 114,
   "supply_chain": 63,
   "fx_macro": 73,
   "cyber": 47,
   "maritime": 110,
   "oil_commodity": 64
  },
  "top_places": [
   "United States",
   "United Kingdom",
   "Iran",
   "Russia",
   "Yemen",
   "Saudi Arabia",
   "France",
   "India"
  ],
  "candidates": 30
 },
 "events": [
  {
   "id": "LIVE-001",
   "lat": 39.9289,
   "lng": 116.388,
   "title": "미국, 중국 반도체 접근 제한 촉구 및 레바논 헤즈볼라 무기 창고 타격",
   "source": "kelo.com / ksevradio.com",
   "sources": [
    {
     "url": "https://kelo.com/2026/12/15/republican-lawmaker-urges-trump-administration-to-extend-crackdown-on-chinese-access-to-us-chips/",
     "domain": "kelo.com"
    },
    {
     "url": "https://ksevradio.com/the-media-line-idf-targets-underground-hezbollah-weapons-depots-and-former-missile-factory-in-lebanon/",
     "domain": "ksevradio.com"
    }
   ],
   "region": "중국, 레바논",
   "category": "supply_chain",
   "summary": "미국 공화당 의원이 트럼프 행정부에 중국의 미국 반도체 접근을 제한하는 조치를 연장할 것을 촉구했습니다. 한편, 이스라엘 방위군은 레바논 내 헤즈볼라의 지하 무기 창고와 미사일 공장을 타격했습니다.",
   "impact_industries": [
    "semiconductor",
    "automotive",
    "consumer",
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 80,
    "automotive": 60,
    "consumer": 50,
    "energy": 20,
    "manufacturing": 70,
    "chemical": 30
   },
   "risk_score": 80,
   "risk_level": "high",
   "prev_score": 80,
   "created_at": "2026-12-15T16:51:49.472932+00:00",
   "insight": {
    "why_it_matters": "미국의 대중국 반도체 제재 강화는 글로벌 반도체 공급망에 직접적인 영향을 미칠 수 있으며, 지정학적 긴장 고조는 중동 지역의 물류 및 에너지 공급에 불안정성을 야기할 수 있습니다.",
    "business_impact": "반도체 기업은 공급망 차질 및 가격 변동에 직면할 수 있으며, 중동 지역과 관련된 기업은 운송 경로 변경 또는 비용 증가를 고려해야 합니다.",
    "recommended_actions": [
     "중국향 반도체 수출 통제 강화 동향 모니터링",
     "대체 공급처 확보 방안 검토",
     "중동 지역 운송로 리스크 평가 및 대체 경로 확보",
     "지정학적 긴장 고조에 따른 원자재 수급 불안정성 대비"
    ],
    "confidence": 0.7
   }
  },
  {
   "id": "LIVE-003",
   "lat": 13.478,
   "lng": 44.0806,
   "title": "홍해 및 오만만 해상 위험 증가, 유가 상승 압력",
   "source": "wsls.com / al-monitor.com / blueprint.ng / news.az",
   "sources": [
    {
     "url": "https://www.wsls.com/news/world/2026/12/15/saudi-arabia-intercepts-a-houthi-missile-headed-for-riyadh-and-other-mideast-news/",
     "domain": "wsls.com"
    },
    {
     "url": "https://www.al-monitor.com/originals/2026/12/two-indian-seafarers-missing-after-attack-ship-oman-coast",
     "domain": "al-monitor.com"
    },
    {
     "url": "https://blueprint.ng/oil-prices-rise-again-after-reports-of-houthi-attacks-on-saudi-arabia/",
     "domain": "blueprint.ng"
    },
    {
     "url": "https://news.az/news/iran-warns-tanker-owners-against-trusting-us-claims-that-strait-of-hormuz-is-open",
     "domain": "news.az"
    }
   ],
   "region": "예멘, 오만, 사우디아라비아, 이란",
   "category": "maritime",
   "summary": "사우디아라비아는 예멘 후티 반군의 리야드 향 미사일을 요격했으며, 오만 해안에서는 선박 공격으로 인도인 선원 2명이 실종되었습니다. 또한, 유가 상승은 후티의 사우디 공격 보도와 관련이 있으며, 이란은 호르무즈 해협의 안전에 대한 미국의 주장을 신뢰하지 말라고 경고했습니다.",
   "impact_industries": [
    "energy",
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 20,
    "consumer": 30,
    "energy": 80,
    "manufacturing": 40,
    "chemical": 30
   },
   "risk_score": 80,
   "risk_level": "high",
   "prev_score": 80,
   "created_at": "2026-12-15T16:51:49.472932+00:00",
   "insight": {
    "why_it_matters": "중동 지역의 지정학적 긴장 고조는 해상 물류의 주요 통로인 홍해와 호르무즈 해협의 안전을 위협하며, 이는 국제 유가 상승으로 이어져 전 세계 경제에 부담을 줄 수 있습니다.",
    "business_impact": "해운업체는 운송 지연 및 보험료 상승에 직면할 수 있으며, 에너지 기업은 원유 수급 불안정 및 가격 변동성 확대에 대비해야 합니다. 소비재 및 제조업체는 물류 비용 증가로 인한 수익성 악화를 겪을 수 있습니다.",
    "recommended_actions": [
     "홍해 및 호르무즈 해협 운송로 리스크 상시 모니터링",
     "대체 운송 경로 확보 및 물류 비용 변동성 관리",
     "국제 유가 변동 추이 주시 및 에너지 비축량 점검",
     "중동 지역 정세 변화에 따른 공급망 영향 분석"
    ],
    "confidence": 0.85
   }
  },
  {
   "id": "LIVE-004",
   "lat": 46.0,
   "lng": 25.0,
   "title": "글로벌 랜섬웨어 작전 차단 및 사이버 공격 경고",
   "source": "10news.com / dailymail.com / siasat.com / news.tuoitre.vn",
   "sources": [
    {
     "url": "https://www.10news.com/science-and-tech/data-privacy-and-cybersecurity/fbi-shuts-down-400-million-akira-ransomware-operation",
     "domain": "10news.com"
    },
    {
     "url": "https://www.dailymail.com/money/markets/article-16370433/Banks-taken-cyber-attacks-warns-Godfather-AI-Geoffrey-Hinton.html",
     "domain": "dailymail.com"
    },
    {
     "url": "https://www.siasat.com/cyber-attacks-are-rising-is-it-time-to-keep-some-cash-at-home-3601854/",
     "domain": "siasat.com"
    },
    {
     "url": "https://news.tuoitre.vn/police-neutralize-ransomware-group-servers-in-intl-operation-103261215134526634.htm",
     "domain": "news.tuoitre.vn"
    }
   ],
   "region": "루마니아, 영국, 호주, 러시아",
   "category": "cyber",
   "summary": "FBI는 4억 달러 규모의 아키라 랜섬웨어 작전을 차단했으며, 영국에서는 은행들이 사이버 공격 위험에 노출되어 있다는 경고가 나왔습니다. 호주에서는 사이버 공격 증가에 따라 현금 보유 필요성이 제기되었고, 러시아에서는 국제 작전을 통해 랜섬웨어 그룹 서버가 무력화되었습니다.",
   "impact_industries": [
    "semiconductor",
    "automotive",
    "consumer",
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 60,
    "automotive": 70,
    "consumer": 70,
    "energy": 50,
    "manufacturing": 80,
    "chemical": 60
   },
   "risk_score": 80,
   "risk_level": "high",
   "prev_score": 80,
   "created_at": "2026-12-15T16:51:49.472932+00:00",
   "insight": {
    "why_it_matters": "랜섬웨어 공격은 기업의 운영 중단, 데이터 유출, 막대한 금전적 손실을 초래할 수 있습니다. 주요 기반 시설에 대한 사이버 공격은 국가 안보와 경제 시스템 전반에 심각한 위협이 됩니다.",
    "business_impact": "모든 산업 분야의 기업은 랜섬웨어 공격으로 인한 운영 중단 및 데이터 복구 비용 증가 위험에 직면합니다. 특히 민감한 데이터를 다루는 금융, 제조, 에너지 분야는 더욱 취약합니다.",
    "recommended_actions": [
     "최신 랜섬웨어 동향 및 예방 조치 업데이트",
     "정기적인 데이터 백업 및 복구 계획 점검",
     "임직원 대상 사이버 보안 인식 교육 강화",
     "사이버 보험 가입 및 보장 범위 검토"
    ],
    "confidence": 0.9
   }
  },
  {
   "id": "LIVE-007",
   "lat": 60.0,
   "lng": 100.0,
   "title": "사우디 원유 생산량 감소",
   "source": "hellenicshippingnews.com",
   "sources": [
    {
     "url": "https://www.hellenicshippingnews.com/saudi-crude-oil-production-drops-in-november-opec-report-says/",
     "domain": "hellenicshippingnews.com"
    }
   ],
   "region": "러시아",
   "category": "oil_commodity",
   "summary": "OPEC 보고서에 따르면, 사우디아라비아의 원유 생산량이 11월에 감소했습니다.",
   "impact_industries": [
    "energy"
   ],
   "industry_scores": {
    "semiconductor": 5,
    "automotive": 5,
    "consumer": 10,
    "energy": 75,
    "manufacturing": 10,
    "chemical": 10
   },
   "risk_score": 75,
   "risk_level": "high",
   "prev_score": 75,
   "created_at": "2026-12-15T16:51:49.472932+00:00",
   "insight": {
    "why_it_matters": "주요 산유국의 생산량 변화는 국제 유가에 직접적인 영향을 미치며, 이는 에너지 비용 상승으로 이어져 전반적인 경제 활동에 영향을 줄 수 있습니다.",
    "business_impact": "에너지 기업은 공급량 감소에 따른 가격 상승 가능성에 대비해야 하며, 원유 의존도가 높은 산업은 생산 비용 증가에 직면할 수 있습니다.",
    "recommended_actions": [
     "사우디아라비아 및 OPEC의 생산량 정책 변화 주시",
     "국제 유가 변동성 확대에 따른 재고 관리 및 비용 절감 방안 검토",
     "대체 에너지원 확보 및 에너지 효율 개선 노력 강화"
    ],
    "confidence": 0.7
   }
  },
  {
   "id": "LIVE-006",
   "lat": 35.75,
   "lng": 51.5148,
   "title": "이란, 석유 수출 지속 및 EU 제재",
   "source": "garoweonline.com / article.wn.com",
   "sources": [
    {
     "url": "https://www.garoweonline.com/en/news/world/gulf-states/iran-says-it-still-sells-oil-despite-blockade",
     "domain": "garoweonline.com"
    },
    {
     "url": "https://article.wn.com/view/2026/12/15/EU_sanctions_Iran_over_cyberattack_on_French_supermarket_fri/",
     "domain": "article.wn.com"
    }
   ],
   "region": "이란",
   "category": "sanctions",
   "summary": "이란은 봉쇄에도 불구하고 석유를 계속 판매하고 있다고 밝혔습니다. 한편, EU는 이란의 사이버 공격에 대한 제재를 부과했습니다.",
   "impact_industries": [
    "energy"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 10,
    "consumer": 10,
    "energy": 70,
    "manufacturing": 20,
    "chemical": 20
   },
   "risk_score": 70,
   "risk_level": "high",
   "prev_score": 70,
   "created_at": "2026-12-15T16:51:49.472932+00:00",
   "insight": {
    "why_it_matters": "이란의 석유 수출 지속은 국제 유가에 영향을 미칠 수 있으며, EU의 제재는 이란의 에너지 부문 및 관련 거래에 직접적인 영향을 미칩니다.",
    "business_impact": "에너지 기업은 이란산 원유의 시장 공급량 변동에 따른 가격 영향을 고려해야 합니다. 이란과 거래하는 기업은 제재 준수 및 잠재적 사업 위험을 관리해야 합니다.",
    "recommended_actions": [
     "이란산 원유 공급량 변동 및 국제 유가 추이 모니터링",
     "이란 관련 제재 조치 및 이행 현황 파악",
     "이란과의 거래 시 법적, 규제적 위험 평가"
    ],
    "confidence": 0.75
   }
  },
  {
   "id": "LIVE-002",
   "lat": 46.0,
   "lng": 2.0,
   "title": "EU, 이란 사이버 공격 및 제재 관련 조치 강화",
   "source": "freshplaza.com / article.wn.com / itechpost.com",
   "sources": [
    {
     "url": "https://www.freshplaza.com/north-america/article/9902867/eu-sanctions-iranian-cyber-unit-over-french-supermarket-refrigeration-attacks/",
     "domain": "freshplaza.com"
    },
    {
     "url": "https://article.wn.com/view/2026/12/15/EU_sanctions_Iran_over_cyberattack_on_French_supermarket_fri/",
     "domain": "article.wn.com"
    },
    {
     "url": "https://www.itechpost.com/articles/238040/20261215/apple-faces-developer-account-suspension-issues-over-eu-russia-sanctions.htm",
     "domain": "itechpost.com"
    }
   ],
   "region": "이란, 프랑스, 아르헨티나",
   "category": "sanctions",
   "summary": "EU가 프랑스 슈퍼마켓 냉장 시스템을 공격한 이란 사이버 부대에 제재를 가했습니다. 또한, EU의 이란 제재와 관련하여 애플의 개발자 계정 중단 문제가 발생했습니다.",
   "impact_industries": [
    "semiconductor",
    "consumer",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 40,
    "automotive": 30,
    "consumer": 60,
    "energy": 20,
    "manufacturing": 50,
    "chemical": 40
   },
   "risk_score": 60,
   "risk_level": "medium",
   "prev_score": 60,
   "created_at": "2026-12-15T16:51:49.472932+00:00",
   "insight": {
    "why_it_matters": "사이버 공격에 대한 제재는 국제적인 사이버 안보 규범을 강화하며, 이는 관련 기술 및 서비스 제공업체에 영향을 미칠 수 있습니다. 또한, 제재는 글로벌 기업의 운영 및 무역에 직접적인 영향을 줍니다.",
    "business_impact": "사이버 보안 솔루션 기업은 규제 강화에 따른 수요 증가를 기대할 수 있으나, 제재 대상 국가와 거래하는 기업은 사업 중단 또는 매출 감소 위험에 노출됩니다.",
    "recommended_actions": [
     "EU 및 관련국의 제재 대상 확대 여부 모니터링",
     "이란과의 거래 시 법률 및 규제 준수 여부 재확인",
     "사이버 공격 관련 기업의 보험 및 보안 강화 조치 점검",
     "애플 등 플랫폼 기업의 제재 관련 정책 변화 주시"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-008",
   "lat": -13.5,
   "lng": 34.0,
   "title": "아프리카 에너지, 불법 택시 영업 관련 전기차 압수",
   "source": "malawivoice.com",
   "sources": [
    {
     "url": "https://www.malawivoice.com/2026/12/15/drtss-impounds-sky-energy-africa-electric-vehicles-over-illegal-taxi-operations/",
     "domain": "malawivoice.com"
    }
   ],
   "region": "말라위",
   "category": "oil_commodity",
   "summary": "아프리카 에너지(Africa Energy)가 불법 택시 영업과 관련하여 전기차를 압수당했습니다.",
   "impact_industries": [
    "automotive",
    "energy"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 40,
    "consumer": 30,
    "energy": 50,
    "manufacturing": 20,
    "chemical": 10
   },
   "risk_score": 50,
   "risk_level": "medium",
   "prev_score": 50,
   "created_at": "2026-12-15T16:51:49.472932+00:00",
   "insight": {
    "why_it_matters": "전기차 및 에너지 관련 규제는 신재생 에너지 전환 및 관련 산업의 성장에 영향을 미칩니다. 불법 영업 단속은 해당 시장의 투명성 및 합법적 사업 환경 조성에 중요합니다.",
    "business_impact": "전기차 제조업체 및 관련 서비스 제공업체는 규제 변화에 따른 사업 모델 조정이 필요할 수 있습니다. 또한, 현지 법규 준수 여부가 사업 지속 가능성에 영향을 미칩니다.",
    "recommended_actions": [
     "말라위 등 아프리카 지역 전기차 관련 규제 동향 파악",
     "현지 법규 및 사업 허가 요건 준수 여부 점검",
     "전기차 시장 성장 잠재력 및 리스크 평가"
    ],
    "confidence": 0.55
   }
  },
  {
   "id": "LIVE-005",
   "lat": 51.5,
   "lng": -0.116667,
   "title": "영국, 남수단 공무원 제재 강화",
   "source": "kenya-today.com / arabnews.com",
   "sources": [
    {
     "url": "https://kenya-today.com/report-uk-sanctions-four-south-sudanese-officials-amid-escalating-violence-43305/",
     "domain": "kenya-today.com"
    },
    {
     "url": "https://www.arabnews.com/world/uk-sanctions-four-south-sudan-officials-for-atrocities-3016562",
     "domain": "arabnews.com"
    }
   ],
   "region": "남수단, 영국",
   "category": "sanctions",
   "summary": "영국이 폭력 사태를 이유로 남수단 공무원 4명에게 제재를 부과했습니다.",
   "impact_industries": [],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 10,
    "consumer": 10,
    "energy": 10,
    "manufacturing": 10,
    "chemical": 10
   },
   "risk_score": 10,
   "risk_level": "low",
   "prev_score": 10,
   "created_at": "2026-12-15T16:51:49.472932+00:00",
   "insight": {
    "why_it_matters": "국제 사회의 제재는 특정 국가 또는 개인의 활동에 영향을 미치며, 이는 관련 기업의 사업 기회 또는 공급망에 간접적인 영향을 줄 수 있습니다.",
    "business_impact": "남수단과 직간접적으로 관련된 기업은 거래 제한 또는 자산 동결 등의 위험에 노출될 수 있습니다. 또한, 제재 대상 확대 가능성을 염두에 두어야 합니다.",
    "recommended_actions": [
     "남수단 관련 제재 현황 및 확대 가능성 모니터링",
     "남수단과의 거래 시 법적, 규제적 위험 평가",
     "현지 파트너사의 제재 준수 여부 확인"
    ],
    "confidence": 0.6
   }
  }
 ]
};
