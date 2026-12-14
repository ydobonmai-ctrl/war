// 자동 생성 파일 (scripts/update_live.py) — 직접 수정하지 마세요
window.LIVE_DATA = {
 "generatedAt": "2026-12-14T10:50:59.712525+00:00",
 "window": {
  "hours": 24,
  "files": 96,
  "until": "2026-12-14T11:00:00+00:00"
 },
 "source": "GDELT 2.0 Events (15분 단위 공개 파일)",
 "model": "gemini-2.5-flash",
 "stats": {
  "matched_events": 376,
  "by_category": {
   "sanctions": 73,
   "cyber": 65,
   "maritime": 102,
   "fx_macro": 12,
   "oil_commodity": 47,
   "supply_chain": 77
  },
  "top_places": [
   "Russia",
   "Iran",
   "India",
   "Yemen",
   "United Kingdom",
   "United States",
   "Ukraine",
   "Israel"
  ],
  "candidates": 30
 },
 "events": [
  {
   "id": "LIVE-002",
   "lat": 26.1799,
   "lng": 56.2477,
   "title": "오만 인근 해상 유조선 피격 및 호르무즈 해협 긴장 고조",
   "source": "gulfnews.com / shipandbunker.com",
   "sources": [
    {
     "url": "https://gulfnews.com/world/mena/unknown-projectile-strikes-tanker-near-oman-as-hormuz-tensions-persist-1.500782692",
     "domain": "gulfnews.com"
    },
    {
     "url": "https://shipandbunker.com/news/world/410250-tanker-hit-off-the-coast-of-oman",
     "domain": "shipandbunker.com"
    }
   ],
   "region": "오만",
   "category": "maritime",
   "summary": "오만 해역 인근에서 정체불명의 발사체가 유조선을 타격했으며, 호르무즈 해협 주변의 지정학적 긴장이 지속되고 있습니다.",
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
    "energy": 90,
    "manufacturing": 70,
    "chemical": 80
   },
   "risk_score": 90,
   "risk_level": "high",
   "prev_score": 90,
   "created_at": "2026-12-14T10:50:59.712525+00:00",
   "insight": {
    "why_it_matters": "중동 해상 물류 요충지에서의 선박 피격은 에너지 및 원자재 운송 항로에 직접적인 위협이 되어 원유 및 석유화학 원료 가격 변동성을 확대합니다.",
    "business_impact": "중동발 에너지 및 화학 원료 수급의 불확실성이 커지고 해상 운송 보험료 및 운임 상승 압력이 가중됩니다.",
    "recommended_actions": [
     "중동 노선 해상 화물 및 유조선 운항 상황 실시간 추적",
     "석유화학 원자재 및 에너지 조달 다변화 검토",
     "해상 운송 보험료 인상 분에 따른 물류비용 점검"
    ],
    "confidence": 0.9
   }
  },
  {
   "id": "LIVE-003",
   "lat": 37.4536,
   "lng": 126.732,
   "title": "삼성전자, 보안 우려로 칩 생산 시설 내 스마트 안경 반입 금지",
   "source": "koreatimes.co.kr",
   "sources": [
    {
     "url": "https://www.koreatimes.co.kr/business/companies/20261214/samsung-bans-smart-glasses-at-chip-facilities-over-security-concerns",
     "domain": "koreatimes.co.kr"
    }
   ],
   "region": "대한민국",
   "category": "supply_chain",
   "summary": "삼성전자가 보안 유출 방지를 위해 반도체 제조 및 생산 시설 내 스마트 안경 반입을 전면 금지했습니다.",
   "impact_industries": [
    "semiconductor",
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 90,
    "automotive": 20,
    "consumer": 10,
    "energy": 10,
    "manufacturing": 60,
    "chemical": 20
   },
   "risk_score": 90,
   "risk_level": "high",
   "prev_score": 90,
   "created_at": "2026-12-14T10:50:59.712525+00:00",
   "insight": {
    "why_it_matters": "첨단 제조 공정에서의 보안 강화 조치는 기술 유출 방지를 위한 필수 절차이나, 현장 엔지니어의 원격 협업 및 스마트 기기 활용 프로세스에 영향을 줍니다.",
    "business_impact": "보안 규정 강화로 인해 반도체 및 첨단 제조 공장 내외부의 커뮤니케이션 및 유지보수 절차가 일부 조정될 수 있습니다.",
    "recommended_actions": [
     "사내 첨단 제조 시설 보안 규정 및 웨어러블 기기 반입 지침 재확인",
     "공장 내 보안 솔루션 및 출입 통제 절차 점검",
     "협력사의 보안 준수 여부 모니터링"
    ],
    "confidence": 0.95
   }
  },
  {
   "id": "LIVE-005",
   "lat": 54.0,
   "lng": -4.0,
   "title": "영국의 대러시아 제재 강화 및 에너지 부문 사이버 공격 배후 지목",
   "source": "en.apa.az / theguardian.com / news.az / moneycontrol.com",
   "sources": [
    {
     "url": "https://en.apa.az/europe/uk-imposes-sanctions-on-russias-federal-security-service-542048",
     "domain": "en.apa.az"
    },
    {
     "url": "https://www.theguardian.com/technology/2026/dec/14/uk-accuses-russia-of-launching-major-cyber-attack-on-energy-sector",
     "domain": "theguardian.com"
    },
    {
     "url": "https://news.az/news/russia-was-behind-cyber-attack-on-uk-energy-sector-burnham-says",
     "domain": "news.az"
    },
    {
     "url": "https://www.moneycontrol.com/world/uk-almost-certain-russia-behind-cyberattack-on-energy-sector-says-burnham-article-14103241.html",
     "domain": "moneycontrol.com"
    }
   ],
   "region": "영국",
   "category": "sanctions",
   "summary": "영국 정부가 러시아 연방보안국을 상대로 제재를 부과하고, 러시아가 자국 에너지 부문 주요 사이버 공격의 배후라고 공식 비판했습니다.",
   "impact_industries": [
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 20,
    "automotive": 30,
    "consumer": 20,
    "energy": 80,
    "manufacturing": 50,
    "chemical": 40
   },
   "risk_score": 80,
   "risk_level": "high",
   "prev_score": 80,
   "created_at": "2026-12-14T10:50:59.712525+00:00",
   "insight": {
    "why_it_matters": "지정학적 갈등과 대러시아 제재의 심화는 글로벌 에너지 시장의 불안정성을 높이고 사이버 보안 위협을 고조시킵니다.",
    "business_impact": "유럽 시장을 겨냥한 사이버 보안 규제가 강화될 수 있으며, 에너지 가격 변동에 따른 제조 원가 압박이 발생할 수 있습니다.",
    "recommended_actions": [
     "유럽 지역 진출 기업의 사이버 보안 인프라 방어태세 점검",
     "대러 제재 품목 관련 컴플라이언스 재확인",
     "에너지 가격 변동성에 따른 비용 시뮬레이션"
    ],
    "confidence": 0.85
   }
  },
  {
   "id": "LIVE-001",
   "lat": 20.0,
   "lng": 77.0,
   "title": "마이크로소프트 클라우드 서비스 장애로 인한 글로벌 항공 및 기업 IT 마비",
   "source": "freemalaysiatoday.com / siasat.com / dailymail.com / theguardian.com / news.az /",
   "sources": [
    {
     "url": "https://www.freemalaysiatoday.com/category/world/2026/12/14/indigo-cancels-flights-amid-microsoft-services-outage",
     "domain": "freemalaysiatoday.com"
    },
    {
     "url": "https://www.siasat.com/azure-outage-services-restored-residual-impact-being-fixed-3600670/",
     "domain": "siasat.com"
    },
    {
     "url": "https://www.dailymail.com/news/article-16367687/New-Look-suspends-online-orders-website-hit-cyber-attack-just-days-Christmas.html",
     "domain": "dailymail.com"
    },
    {
     "url": "https://www.theguardian.com/politics/live/2026/dec/14/defense-report-nato-russia-cyber-attack-g20-burnham-labour-conservatives-latest-news-updates",
     "domain": "theguardian.com"
    },
    {
     "url": "https://news.az/news/russia-was-behind-cyber-attack-on-uk-energy-sector-burnham-says",
     "domain": "news.az"
    },
    {
     "url": "https://www.outlookindia.com/national/breaking-news-india-world-live-updates-g20-summit-microsoft-azure-outage-indigo-flight-cancellations-bengal-coal-mine-explosion-up-punjab-election-2027-dec-14",
     "domain": "outlookindia.com"
    },
    {
     "url": "https://www.mid-day.com/news/india-news/article/indigo-flight-disruptions-more-than-280-flights-cancelled-after-global-microsoft-service-outage-23663939",
     "domain": "mid-day.com"
    },
    {
     "url": "https://www.business-standard.com/industry/aviation/indigo-cancels-over-270-flights-amid-microsoft-outage-all-you-need-to-know-126121400202_1.html",
     "domain": "business-standard.com"
    },
    {
     "url": "https://www.cnbc.com/2026/12/14/india-indigo-flights-cancelled-microsoft-outage.html",
     "domain": "cnbc.com"
    },
    {
     "url": "https://www.businesstoday.in/markets/stocks/story/indigo-shares-in-focus-after-airline-cancels-269-flights-amid-microsoft-outage-details-572988-2026-12-14",
     "domain": "businesstoday.in"
    }
   ],
   "region": "글로벌",
   "category": "cyber",
   "summary": "마이크로소프트 서비스 장애와 사이버 공격 연계 정황으로 인해 인도 인디고 항공의 대규모 결항 및 영국 뉴룩의 온라인 주문 중단 등 글로벌 기업들의 운영 차질이 발생했습니다.",
   "impact_industries": [
    "semiconductor",
    "automotive",
    "consumer",
    "energy",
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 40,
    "automotive": 50,
    "consumer": 70,
    "energy": 60,
    "manufacturing": 50,
    "chemical": 30
   },
   "risk_score": 70,
   "risk_level": "high",
   "prev_score": 70,
   "created_at": "2026-12-14T10:50:59.712525+00:00",
   "insight": {
    "why_it_matters": "클라우드 인프라 장애는 물류, 유통, 항공 등 전 산업의 실시간 운영 시스템에 즉각적인 마비 효과를 초래하므로 공급망 가시성 확보에 치명적입니다.",
    "business_impact": "글로벌 물류 및 항공편 차질로 인해 부품 및 완제품 배송 지연 가능성이 높으며, 소비재 기업의 온라인 판매 및 고객 서비스에 일시적 타격이 예상됩니다.",
    "recommended_actions": [
     "사내 및 협력사의 클라우드 서비스 종속성 점검",
     "핵심 물류 시스템의 이중화 및 백업 체계 확인",
     "글로벌 운송 파트너사의 IT 시스템 장애 여부 모니터링"
    ],
    "confidence": 0.85
   }
  },
  {
   "id": "LIVE-004",
   "lat": 44.8186,
   "lng": 20.4681,
   "title": "세르비아 폭발물 공장 대형 폭발 사고 발생",
   "source": "winnipegfreepress.com / khaama.com",
   "sources": [
    {
     "url": "https://www.winnipegfreepress.com/world/2026/12/14/serbia-grapples-with-aftermath-of-massive-explosives-factory-blast-that-killed-14-people",
     "domain": "winnipegfreepress.com"
    },
    {
     "url": "https://www.khaama.com/serbia-factory-explosions-kill-14-injure-1700/",
     "domain": "khaama.com"
    }
   ],
   "region": "세르비아",
   "category": "supply_chain",
   "summary": "세르비아의 대규모 폭발물 및 관련 제조 공장에서 대형 폭발 사고가 발생하여 인명 피해와 함께 공장 가동에 차질이 빚어졌습니다.",
   "impact_industries": [
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 30,
    "consumer": 10,
    "energy": 40,
    "manufacturing": 60,
    "chemical": 70
   },
   "risk_score": 70,
   "risk_level": "high",
   "prev_score": 80,
   "created_at": "2026-12-14T10:50:59.712525+00:00",
   "insight": {
    "why_it_matters": "특수 제조 공장의 사고는 특정 산업용 소재 및 화학 물질의 글로벌 공급망에 국지적인 병목 현상을 유발할 수 있습니다.",
    "business_impact": "유럽발 연관 제조 소재의 수급 불안정 가능성이 있으며, 대체 공급처 확보가 필요할 수 있습니다.",
    "recommended_actions": [
     "유럽 지역 제조 부품 및 화학 소재 공급망 리스크 점검",
     "대체 공급선 리스트 최신화",
     "재고 수준 적정성 검토"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-006",
   "lat": 24.7863,
   "lng": 67.133,
   "title": "파키스탄 카라치 플라스틱 공장 대형 화재 발생",
   "source": "arynews.tv",
   "sources": [
    {
     "url": "https://arynews.tv/two-dead-as-fire-erupts-at-plastic-factory-in-korangi-karachi",
     "domain": "arynews.tv"
    }
   ],
   "region": "파키스탄",
   "category": "supply_chain",
   "summary": "파키스탄 신드주 카라치의 플라스틱 제조 공장에서 화재가 발생하여 인명 피해와 함께 생산 시설 소실이 발생했습니다.",
   "impact_industries": [
    "consumer",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 30,
    "consumer": 40,
    "energy": 20,
    "manufacturing": 50,
    "chemical": 70
   },
   "risk_score": 70,
   "risk_level": "high",
   "prev_score": 70,
   "created_at": "2026-12-14T10:50:59.712525+00:00",
   "insight": {
    "why_it_matters": "개별 공장의 화재 사고이나, 지역 내 플라스틱 및 포장재 원부자재 수급에 단기적인 차질을 줄 수 있습니다.",
    "business_impact": "특정 지역의 플라스틱 가공 및 포장 관련 원부자재 조달 단가에 미미한 영향이 있을 수 있습니다.",
    "recommended_actions": [
     "포장재 및 플라스틱 부품 조달처 다변화 여부 확인",
     "사내외 제조 시설 화재 예방 및 안전 점검 실시"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-007",
   "lat": 8.0,
   "lng": -2.0,
   "title": "가나 고무 수출 금지 조치 및 할당제 전환 논란",
   "source": "ghanamma.com",
   "sources": [
    {
     "url": "https://www.ghanamma.com/2026/12/14/traders-challenge-basis-for-rubber-export-ban-push-for-quota-system/",
     "domain": "ghanamma.com"
    }
   ],
   "region": "가나",
   "category": "sanctions",
   "summary": "가나의 트레이더들이 고무 수출 금지 조치에 반발하며 할당제 도입을 촉구하고 나섰습니다.",
   "impact_industries": [
    "automotive",
    "consumer",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 0,
    "automotive": 60,
    "consumer": 40,
    "energy": 10,
    "manufacturing": 50,
    "chemical": 70
   },
   "risk_score": 70,
   "risk_level": "high",
   "prev_score": 70,
   "created_at": "2026-12-14T10:50:59.712525+00:00",
   "insight": {
    "why_it_matters": "천연고무 등 핵심 원자재의 수출 통제 및 규제 변화는 자동차 타이어 및 관련 고무 제품 제조사의 원가 및 수급에 직결됩니다.",
    "business_impact": "천연고무 원료 수급 지연 및 가격 상승 압력이 발생하여 자동차 부품 및 소비재 제조 원가에 부담을 줍니다.",
    "recommended_actions": [
     "천연고무 및 관련 원부자재 재고 현황 파악",
     "아프리카 외 대체 산지(동남아 등) 공급망 계약 조건 점검",
     "원가 상승에 따른 가격 전가 가능성 검토"
    ],
    "confidence": 0.75
   }
  }
 ]
};
