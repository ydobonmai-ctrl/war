// 자동 생성 파일 (scripts/update_live.py) — 직접 수정하지 마세요
window.LIVE_DATA = {
 "generatedAt": "2026-12-25T03:12:03.663461+00:00",
 "window": {
  "hours": 24,
  "files": 96,
  "until": "2026-12-25T03:15:00+00:00"
 },
 "source": "GDELT 2.0 Events (15분 단위 공개 파일)",
 "model": "gemini-2.5-flash",
 "stats": {
  "matched_events": 427,
  "by_category": {
   "supply_chain": 71,
   "sanctions": 89,
   "maritime": 145,
   "cyber": 38,
   "oil_commodity": 54,
   "fx_macro": 30
  },
  "top_places": [
   "United States",
   "Iran",
   "China",
   "Saudi Arabia",
   "Oman",
   "Yemen",
   "India",
   "Russia"
  ],
  "candidates": 30
 },
 "events": [
  {
   "id": "LIVE-001",
   "lat": 35.0,
   "lng": 105.0,
   "title": "미국 대중 반도체 수출 통제 법안 서명 및 추가 규제",
   "source": "wonw1280.iheart.com / econotimes.com / newindianexpress.com",
   "sources": [
    {
     "url": "https://wonw1280.iheart.com/content/2026-12-24-trump-to-sign-sweeping-export-controls-bill-despite-concerns/",
     "domain": "wonw1280.iheart.com"
    },
    {
     "url": "https://econotimes.com/Trump-Backs-China-Chip-Curbs-as-Trade-Truce-Is-Extended-1789688",
     "domain": "econotimes.com"
    },
    {
     "url": "https://www.newindianexpress.com/world/2026/Dec/24/trump-says-will-not-veto-us-chip-export-control-bill-passed-by-congress",
     "domain": "newindianexpress.com"
    }
   ],
   "region": "중국",
   "category": "sanctions",
   "summary": "미국 행정부가 대중국 반도체 수출 통제 법안에 서명하고 관련 규제를 강화하는 동시에 무역 협조 기조를 유지함.",
   "impact_industries": [
    "semiconductor",
    "automotive",
    "consumer",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 95,
    "automotive": 70,
    "consumer": 50,
    "energy": 30,
    "manufacturing": 80,
    "chemical": 40
   },
   "risk_score": 95,
   "risk_level": "high",
   "prev_score": 95,
   "created_at": "2026-12-25T03:12:03.663461+00:00",
   "insight": {
    "why_it_matters": "한국 반도체 및 첨단 제조 기업의 대중국 장비 및 부품 수출 공급망에 직접적인 타격을 줄 수 있으며, 미중 기술 패권 경쟁에 따른 대체 공급망 확보가 시급함.",
    "business_impact": "중국 내 생산 시설을 둔 국내 기업의 부품 조달 및 완제품 출하 과정에서 규제 리스크가 확대됨.",
    "recommended_actions": [
     "대중국 수출 품목의 미국 통제 대상 해당 여부 전수 조사",
     "미국 규제에 대비한 대체 공급망 및 우회 수출 경로 검토",
     "현지 법인의 컴플라이언스 조직과 연계한 실시간 모니터링 체계 구축"
    ],
    "confidence": 0.95
   }
  },
  {
   "id": "LIVE-002",
   "lat": 22.5,
   "lng": 51.0,
   "title": "예멘 후티 반군의 오만만 및 사우디 에너지 시설 공격",
   "source": "thecourier.com.au / bignewsnetwork.com / en.apa.az / newsx.com / middleeasteye.n",
   "sources": [
    {
     "url": "https://www.thecourier.com.au/story/9414055/yemens-houthis-claim-new-attacks-against-saudi-arabia/",
     "domain": "thecourier.com.au"
    },
    {
     "url": "http://www.bignewsnetwork.com/news/279522033/houthis-claim-attacks-on-riyadh-power-station-2-saudi-refineries",
     "domain": "bignewsnetwork.com"
    },
    {
     "url": "https://en.apa.az/asia/ukmto-reports-another-tanker-attack-in-strait-of-hormuz-544341",
     "domain": "en.apa.az"
    },
    {
     "url": "http://www.bignewsnetwork.com/news/279523543/yemen-houthis-claim-strategic-gains-as-battle-for-taiz-intensifies",
     "domain": "bignewsnetwork.com"
    },
    {
     "url": "https://www.newsx.com/world/oil-tanker-carrying-13-indian-sailors-hit-by-projectile-near-oman-8-make-it-to-safety-but-2-remain-missing-heres-what-happened-301046/",
     "domain": "newsx.com"
    },
    {
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/three-indian-crew-members-injured-two-missing-tanker-attack-oman",
     "domain": "middleeasteye.net"
    },
    {
     "url": "https://organiser.org/2026/12/24/434400/international/houthis-attack-saudi-power-station-oic-condemns-strikes-as-terrorism-amid-escalating-west-asia-crisis/",
     "domain": "organiser.org"
    },
    {
     "url": "https://timesofoman.com/article/180790-two-indian-crew-members-missing-after-vessel-incident-near-shinas",
     "domain": "timesofoman.com"
    },
    {
     "url": "https://dailypioneer.com/world/2-indian-seafarers-missing-after-oil-tanker-hit-by-projectile-off-oman-coast",
     "domain": "dailypioneer.com"
    }
   ],
   "region": "오만",
   "category": "maritime",
   "summary": "오만 인근 해상에서 유조선이 피격되고 사우디아라비아의 전력 시설과 정유 시설이 공격받아 해상 물류와 에너지 공급 안보에 적신호가 켜짐.",
   "impact_industries": [
    "automotive",
    "consumer",
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 20,
    "automotive": 40,
    "consumer": 50,
    "energy": 90,
    "manufacturing": 75,
    "chemical": 85
   },
   "risk_score": 90,
   "risk_level": "high",
   "prev_score": 90,
   "created_at": "2026-12-25T03:12:03.663461+00:00",
   "insight": {
    "why_it_matters": "중동 지역의 지정학적 긴장 고조로 호르무즈 해협 및 인근 해역의 해상 물류 차질과 유가 변동성 확대가 예상됨.",
    "business_impact": "중동발 원유 및 석유화학 원자재 수송 지연으로 국내 에너지 가격 상승 및 운송비용 증가 우려.",
    "recommended_actions": [
     "중동 항로를 이용하는 선박의 대체 경로 및 안전 현황 점검",
     "원유 및 기초화학 원자재 재고 수준 점검 및 추가 확보",
     "해상 운송 보험료 및 할증료 변동 추이 모니터링"
    ],
    "confidence": 0.9
   }
  },
  {
   "id": "LIVE-007",
   "lat": 24.3183,
   "lng": 118.007,
   "title": "싱가포르 법원의 엔비디아 칩 밀수 의혹 관련 심리",
   "source": "theepochtimes.com",
   "sources": [
    {
     "url": "https://www.theepochtimes.com/world/megaspeed-to-face-singapore-court-amid-nvidia-chip-smuggling-probe-6141118",
     "domain": "theepochtimes.com"
    }
   ],
   "region": "중국",
   "category": "supply_chain",
   "summary": "싱가포르 법원에서 엔비디아 반도체 밀수 의혹과 연관된 기업에 대한 심리가 진행됨.",
   "impact_industries": [
    "semiconductor",
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 90,
    "automotive": 30,
    "consumer": 20,
    "energy": 10,
    "manufacturing": 50,
    "chemical": 10
   },
   "risk_score": 90,
   "risk_level": "high",
   "prev_score": 85,
   "created_at": "2026-12-25T03:12:03.663461+00:00",
   "insight": {
    "why_it_matters": "글로벌 반도체 우회 수출 및 불법 밀수 경로에 대한 사법 당국의 단속이 강화되고 있음을 보여줌.",
    "business_impact": "제3국을 경유하는 반도체 유통망에 대한 규제 당국의 감시가 엄격해져 관련 물류 지연 가능성 증가.",
    "recommended_actions": [
     "제3국 경유 반도체 거래처의 적법성 및 최종 사용자 확인 철저",
     "반도체 및 고부가가치 부품 유통망의 투명성 검증"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-003",
   "lat": -33.45,
   "lng": -70.6667,
   "title": "칠레 영국계 구리 광산 독성 유출 사고로 가동 중단 연장",
   "source": "winnipegfreepress.com",
   "sources": [
    {
     "url": "https://www.winnipegfreepress.com/arts-and-life/life/greenpage/2026/12/24/british-copper-mine-in-chile-behind-major-toxic-spill-will-remain-closed-for-3-more-weeks",
     "domain": "winnipegfreepress.com"
    }
   ],
   "region": "칠레",
   "category": "oil_commodity",
   "summary": "환경 오염 사고로 인해 칠레 소재 주요 구리 광산의 폐쇄 기간이 연장됨.",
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
    "consumer": 30,
    "energy": 40,
    "manufacturing": 85,
    "chemical": 50
   },
   "risk_score": 85,
   "risk_level": "high",
   "prev_score": 85,
   "created_at": "2026-12-25T03:12:03.663461+00:00",
   "insight": {
    "why_it_matters": "글로벌 구리 원자재 공급 차질로 인해 제조업 및 전기·전자 부품의 원가 압박이 가중됨.",
    "business_impact": "비철금속 가격 변동성에 따른 부품 제조 원가 상승 압력 발생.",
    "recommended_actions": [
     "구리 등 주요 비철금속 원자재 계약 단가 및 장기 공급 계약 현황 점검",
     "대체 광산 및 재활용 원자재 조달 가능성 검토",
     "원자재 가격 상승분의 완제품 가격 반영 여부 검토"
    ],
    "confidence": 0.85
   }
  },
  {
   "id": "LIVE-006",
   "lat": 35.0,
   "lng": 105.0,
   "title": "중국 석유 수요 급감 및 탄소 배출량 감소세",
   "source": "baystreet.ca",
   "sources": [
    {
     "url": "https://baystreet.ca/articles/commodities/126218/Chinas-Carbon-Emissions-Set-for-First-Drop-in-a-Decade-as-Oil-Demand-Slumps",
     "domain": "baystreet.ca"
    }
   ],
   "region": "중국",
   "category": "oil_commodity",
   "summary": "중국의 석유 수요 부진과 함께 탄소 배출량이 수십 년 만에 감소세를 기록함.",
   "impact_industries": [
    "automotive",
    "consumer",
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 30,
    "automotive": 50,
    "consumer": 40,
    "energy": 85,
    "manufacturing": 60,
    "chemical": 75
   },
   "risk_score": 85,
   "risk_level": "high",
   "prev_score": 85,
   "created_at": "2026-12-25T03:12:03.663461+00:00",
   "insight": {
    "why_it_matters": "중국 내수 경기 둔화 및 에너지 전환 가속화가 글로벌 에너지 및 석유화학 시장의 수급 구조에 변화를 유발함.",
    "business_impact": "중국향 석유화학 제품 및 에너지 수요 정체에 따른 수출 전략 재조정 필요.",
    "recommended_actions": [
     "중국 시장 내 석유화학 및 에너지 제품 수요 전망치 하향 조정 검토",
     "비중국 지역으로의 수출 다변화 전략 점검"
    ],
    "confidence": 0.85
   }
  },
  {
   "id": "LIVE-008",
   "lat": 52.35,
   "lng": 4.91667,
   "title": "네덜란드 법원의 메타 스마트글래스 판매 금지 판결",
   "source": "politico.eu",
   "sources": [
    {
     "url": "https://www.politico.eu/article/dutch-court-bans-sales-of-meta-smartglasses/",
     "domain": "politico.eu"
    }
   ],
   "region": "네덜란드",
   "category": "sanctions",
   "summary": "네덜란드 법원이 특정 스마트 기기의 판매 금지 처분을 내림.",
   "impact_industries": [
    "semiconductor",
    "consumer"
   ],
   "industry_scores": {
    "semiconductor": 40,
    "automotive": 20,
    "consumer": 70,
    "energy": 10,
    "manufacturing": 30,
    "chemical": 10
   },
   "risk_score": 70,
   "risk_level": "high",
   "prev_score": 70,
   "created_at": "2026-12-25T03:12:03.663461+00:00",
   "insight": {
    "why_it_matters": "유럽 시장 내 IT 하드웨어 및 웨어러블 기기에 대한 규제 리스크가 현실화됨.",
    "business_impact": "유럽향 IT 기기 및 스마트 디바이스 관련 부품 공급망에 일시적인 수요 정체 발생 가능.",
    "recommended_actions": [
     "유럽 지역 IT 가전 및 웨어러블 규제 동향 모니터링",
     "유럽향 제품의 현지 규격 및 컴플라이언스 사전 점검"
    ],
    "confidence": 0.75
   }
  },
  {
   "id": "LIVE-004",
   "lat": 49.0,
   "lng": 32.0,
   "title": "러시아의 대EU 제재 대응 입국 금지 확대",
   "source": "russiaherald.com",
   "sources": [
    {
     "url": "http://www.russiaherald.com/news/279523557/russia-expands-entry-ban-list-in-response-to-eu-sanctions",
     "domain": "russiaherald.com"
    }
   ],
   "region": "우크라이나",
   "category": "sanctions",
   "summary": "유럽연합의 대러시아 제재에 대응하여 러시아가 입국 금지 명단을 확대함.",
   "impact_industries": [
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 20,
    "consumer": 20,
    "energy": 60,
    "manufacturing": 40,
    "chemical": 40
   },
   "risk_score": 60,
   "risk_level": "medium",
   "prev_score": 60,
   "created_at": "2026-12-25T03:12:03.663461+00:00",
   "insight": {
    "why_it_matters": "러시아와 서방 간의 제재 보복 악순환이 지속되면서 유럽 및 러시아 연계 공급망의 불확실성이 지속됨.",
    "business_impact": "러시아-유럽 간 인력 이동 및 물류 서비스에 간접적인 지연 요인으로 작용.",
    "recommended_actions": [
     "러시아 및 인근 지역 출장자 안전 가이드라인 재점검",
     "유럽-러시아 접경 지역 물류 이동 경로 리스크 확인"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-005",
   "lat": 5.55,
   "lng": -0.216667,
   "title": "가나 통신망 장애로 인한 정치·경제적 파장",
   "source": "ghanamma.com",
   "sources": [
    {
     "url": "https://www.ghanamma.com/2026/12/24/mtn-ghana-outage-triggers-political-fallout-93/",
     "domain": "ghanamma.com"
    }
   ],
   "region": "가나",
   "category": "cyber",
   "summary": "가나 주요 통신사의 대규모 통신 장애 발생으로 현지 사회적 혼란과 정치적 파장이 일어남.",
   "impact_industries": [],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 10,
    "consumer": 30,
    "energy": 20,
    "manufacturing": 30,
    "chemical": 10
   },
   "risk_score": 30,
   "risk_level": "low",
   "prev_score": 30,
   "created_at": "2026-12-25T03:12:03.663461+00:00",
   "insight": {
    "why_it_matters": "아프리카 신흥 시장 내 인프라 취약성에 따른 비즈니스 연속성 중단 리스크를 시사함.",
    "business_impact": "가나 현지 법인 및 파트너사의 통신 두절로 인한 업무 마비 및 물류 추적 차질.",
    "recommended_actions": [
     "가나 현지 법인 및 대리점과의 비상 연락망 점검",
     "현지 통신 인프라 장애 대비 백업 통신 수단 마련"
    ],
    "confidence": 0.75
   }
  }
 ]
};
