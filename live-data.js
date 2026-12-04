// 자동 생성 파일 (scripts/update_live.py) — 직접 수정하지 마세요
window.LIVE_DATA = {
 "generatedAt": "2026-12-04T11:34:24.127280+00:00",
 "window": {
  "hours": 24,
  "files": 96,
  "until": "2026-12-04T11:30:00+00:00"
 },
 "source": "GDELT 2.0 Events (15분 단위 공개 파일)",
 "model": "gemini-2.5-flash-lite",
 "stats": {
  "matched_events": 568,
  "by_category": {
   "supply_chain": 106,
   "maritime": 271,
   "oil_commodity": 31,
   "sanctions": 84,
   "fx_macro": 35,
   "cyber": 41
  },
  "top_places": [
   "Saudi Arabia",
   "United States",
   "China",
   "United Kingdom",
   "Iran",
   "Yemen",
   "India",
   "Pakistan"
  ],
  "candidates": 30
 },
 "events": [
  {
   "id": "LIVE-004",
   "lat": 39.9289,
   "lng": 116.388,
   "title": "젠슨 황 엔비디아 CEO, 중국에 칩 판매 지지 및 의회, 중국으로의 칩 밀수 가능성 조사",
   "source": "wcbm.com / knau.org",
   "sources": [
    {
     "url": "https://wcbm.com/national-headline/jensen-huang-backs-selling-chips-to-china-and-believes-it-strengthens-us-national-security/",
     "domain": "wcbm.com"
    },
    {
     "url": "https://www.knau.org/2026-12-03/senators-press-nvidia-ceo-huang-on-security-risks-possible-smuggling-of-chips-to-china",
     "domain": "knau.org"
    }
   ],
   "region": "중국 베이징",
   "category": "supply_chain",
   "summary": "엔비디아 CEO 젠슨 황은 중국에 칩을 판매하는 것이 미국 안보를 강화한다고 주장했다. 미국 의회는 엔비디아 CEO에게 중국으로의 칩 밀수 가능성에 대해 압박했다.",
   "impact_industries": [
    "semiconductor",
    "automotive",
    "consumer",
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 90,
    "automotive": 70,
    "consumer": 80,
    "energy": 20,
    "manufacturing": 70,
    "chemical": 20
   },
   "risk_score": 90,
   "risk_level": "high",
   "prev_score": 90,
   "created_at": "2026-12-04T11:34:24.127280+00:00",
   "insight": {
    "why_it_matters": "첨단 반도체 기술의 수출 통제 및 중국으로의 이전 가능성은 글로벌 반도체 공급망의 지정학적 긴장을 고조시키며, 이는 기술 기업 및 관련 산업에 큰 영향을 미친다.",
    "business_impact": "반도체 공급망의 불확실성 증대, 기술 수출 통제 강화 가능성. 반도체 기업의 매출 및 시장 점유율 변동성 확대.",
    "recommended_actions": [
     "주요 반도체 공급업체의 수출 통제 정책 변화 모니터링",
     "대체 공급망 확보 방안 검토",
     "중국 시장 의존도 재평가"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-006",
   "lat": 25.0,
   "lng": 45.0,
   "title": "미국 공급 증가로 인한 혼란 우려 완화, 유가 하락세 지속",
   "source": "news.az",
   "sources": [
    {
     "url": "https://news.az/news/oil-prices-extend-decline-as-rising-us-supply-eases-disruption-fears",
     "domain": "news.az"
    }
   ],
   "region": "사우디아라비아",
   "category": "oil_commodity",
   "summary": "미국의 원유 공급 증가로 인해 공급 차질에 대한 우려가 완화되면서 국제 유가가 하락세를 이어가고 있다.",
   "impact_industries": [
    "energy"
   ],
   "industry_scores": {
    "semiconductor": 5,
    "automotive": 10,
    "consumer": 15,
    "energy": 80,
    "manufacturing": 10,
    "chemical": 10
   },
   "risk_score": 80,
   "risk_level": "high",
   "prev_score": 80,
   "created_at": "2026-12-04T11:34:24.127280+00:00",
   "insight": {
    "why_it_matters": "유가 하락은 에너지 기업의 수익성에 영향을 미치지만, 원자재 비용 하락은 제조업 및 운송업 등 전반적인 산업에 긍정적인 영향을 줄 수 있다.",
    "business_impact": "에너지 기업의 수익성 감소 가능성. 원자재 비용 하락으로 인한 제조업 및 운송업의 비용 절감 효과.",
    "recommended_actions": [
     "유가 변동 추이 지속 모니터링",
     "에너지 관련 투자 포트폴리오 재검토",
     "원자재 비용 변동이 사업에 미치는 영향 분석"
    ],
    "confidence": 0.7
   }
  },
  {
   "id": "LIVE-002",
   "lat": 32.0,
   "lng": 53.0,
   "title": "예멘 후티 반군의 사우디아라비아 공습 및 미사일 공격",
   "source": "winnipegfreepress.com / ksat.com / cinaradio.com / parisguardian.com",
   "sources": [
    {
     "url": "https://www.winnipegfreepress.com/world/2026/12/03/debris-from-intercepted-houthi-missile-in-riyadh-injures-4-and-other-mideast-news",
     "domain": "winnipegfreepress.com"
    },
    {
     "url": "https://www.ksat.com/news/world/2026/12/03/at-least-4-syrian-military-personnel-killed-in-houthi-attack-in-saudi-arabia-officials-say/",
     "domain": "ksat.com"
    },
    {
     "url": "https://www.cinaradio.com/2026/12/03/syria-says-officers-death-in-saudi-an-accident-but-houthis-claim-missile-strike/",
     "domain": "cinaradio.com"
    },
    {
     "url": "http://www.parisguardian.com/news/279482515/houthi-rebels-strike-central-riyadh-for-first-time-in-years-long-war",
     "domain": "parisguardian.com"
    }
   ],
   "region": "사우디아라비아 리야드",
   "category": "maritime",
   "summary": "예멘 후티 반군이 사우디아라비아 리야드를 향해 미사일 공격을 감행했으며, 이로 인해 민간인 사상자가 발생했다. 시리아는 자국 장교 사망이 사우디의 사고라고 주장했으나 후티는 미사일 공격을 주장했다.",
   "impact_industries": [
    "energy"
   ],
   "industry_scores": {
    "semiconductor": 5,
    "automotive": 10,
    "consumer": 15,
    "energy": 70,
    "manufacturing": 20,
    "chemical": 10
   },
   "risk_score": 70,
   "risk_level": "high",
   "prev_score": 70,
   "created_at": "2026-12-04T11:34:24.127280+00:00",
   "insight": {
    "why_it_matters": "후티 반군의 공격은 홍해를 포함한 중동 지역의 해상 운송로 안보에 대한 위협을 고조시키며, 이는 에너지 공급망에 직접적인 영향을 미칠 수 있다.",
    "business_impact": "중동 지역의 지정학적 긴장 고조로 인한 유가 상승 및 해상 운송 차질 가능성. 에너지 기업의 생산 및 운송 비용 증가.",
    "recommended_actions": [
     "중동 지역의 지정학적 리스크 모니터링 강화",
     "에너지 공급망의 대체 경로 및 비축 물량 점검",
     "해상 운송 보험료 변동 추이 주시"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-003",
   "lat": 47.0,
   "lng": 8.0,
   "title": "전 세계 금융 감시망을 앞서는 사이버 리스크 및 영국 공공 부문 랜섬웨어 결제 금지 제안",
   "source": "northerndailyleader.com.au / newdelhitimes.com / fool.com",
   "sources": [
    {
     "url": "https://www.northerndailyleader.com.au/story/9403044/cyber-risks-moving-too-fast-for-world-finance-watchdogs/",
     "domain": "northerndailyleader.com.au"
    },
    {
     "url": "https://www.newdelhitimes.com/uk-ransomware-payment-ban-public-sector-proposals-2026/",
     "domain": "newdelhitimes.com"
    },
    {
     "url": "https://www.fool.com/investing/2026/12/03/the-nsa-just-issued-the-most-dire-warning-of-this-year-2-cybersecurity-stocks-poised-to-profit-from-the-panic/?source=iedfolrf0000001",
     "domain": "fool.com"
    }
   ],
   "region": "스위스, 영국",
   "category": "cyber",
   "summary": "세계 금융 감시망이 빠르게 발전하는 사이버 리스크를 따라가지 못하고 있으며, 영국은 2026년까지 공공 부문의 랜섬웨어 결제를 금지하는 방안을 제안했다. NSA는 올해 가장 심각한 경고를 발령했다.",
   "impact_industries": [
    "semiconductor",
    "automotive",
    "consumer",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 40,
    "automotive": 50,
    "consumer": 60,
    "energy": 30,
    "manufacturing": 70,
    "chemical": 50
   },
   "risk_score": 70,
   "risk_level": "high",
   "prev_score": 70,
   "created_at": "2026-12-04T11:34:24.127280+00:00",
   "insight": {
    "why_it_matters": "사이버 공격은 금융 시스템뿐만 아니라 산업 제어 시스템(ICS)을 포함한 모든 산업 분야에 심각한 위협이 될 수 있으며, 특히 랜섬웨어 공격은 기업의 운영 중단 및 데이터 유출로 이어질 수 있다.",
    "business_impact": "기업의 운영 중단, 데이터 유출, 금전적 손실 위험 증가. 사이버 보안 투자 확대 필요성 증대.",
    "recommended_actions": [
     "기업의 사이버 보안 태세 전반 점검 및 강화",
     "랜섬웨어 예방 및 대응 계획 업데이트",
     "중요 데이터 백업 및 복구 시스템 점검"
    ],
    "confidence": 0.7
   }
  },
  {
   "id": "LIVE-001",
   "lat": 53.5,
   "lng": -2.21667,
   "title": "팔레스타인 지지자들이 영국 공장 침입 혐의로 유죄 판결",
   "source": "somersetcountygazette.co.uk / newarkadvertiser.co.uk",
   "sources": [
    {
     "url": "https://www.somersetcountygazette.co.uk/news/national/26786318.palestine-action-supporters-guilty-kent-factory-break-in/",
     "domain": "somersetcountygazette.co.uk"
    },
    {
     "url": "https://www.newarkadvertiser.co.uk/national/palestine-action-supporters-guilty-over-kent-factory-break-in-175102/",
     "domain": "newarkadvertiser.co.uk"
    }
   ],
   "region": "영국 맨체스터",
   "category": "supply_chain",
   "summary": "팔레스타인 지지자들이 영국 켄트 지역의 공장에 침입한 혐의로 유죄 판결을 받았다.",
   "impact_industries": [
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 20,
    "consumer": 30,
    "energy": 0,
    "manufacturing": 40,
    "chemical": 10
   },
   "risk_score": 40,
   "risk_level": "medium",
   "prev_score": 40,
   "created_at": "2026-12-04T11:34:24.127280+00:00",
   "insight": {
    "why_it_matters": "영국 내 공장 침입 사건은 공급망의 물리적 보안에 대한 우려를 제기하며, 이는 생산 차질로 이어질 수 있다.",
    "business_impact": "생산 시설의 물리적 보안 강화 필요성 증대 및 잠재적 생산 차질 가능성.",
    "recommended_actions": [
     "공장 및 물류 시설의 물리적 보안 점검 강화",
     "비상 상황 발생 시 대응 계획 재검토",
     "주요 공급망 파트너와의 소통 채널 점검"
    ],
    "confidence": 0.6
   }
  },
  {
   "id": "LIVE-008",
   "lat": 54.0,
   "lng": -4.0,
   "title": "스파이스젯 항공편, 현금 부족으로 운항 중단되어 주가 5% 하락",
   "source": "moneycontrol.com",
   "sources": [
    {
     "url": "https://www.moneycontrol.com/news/business/markets/spicejet-shares-hit-5pc-lower-circuit-as-flights-grounded-amid-cash-crunch-14095804.html",
     "domain": "moneycontrol.com"
    }
   ],
   "region": "인도",
   "category": "fx_macro",
   "summary": "인도의 저가 항공사인 스파이스젯이 현금 부족으로 항공편 운항이 중단되면서 주가가 5% 하락했다.",
   "impact_industries": [
    "consumer"
   ],
   "industry_scores": {
    "semiconductor": 5,
    "automotive": 10,
    "consumer": 40,
    "energy": 10,
    "manufacturing": 10,
    "chemical": 5
   },
   "risk_score": 40,
   "risk_level": "medium",
   "prev_score": 40,
   "created_at": "2026-12-04T11:34:24.127280+00:00",
   "insight": {
    "why_it_matters": "항공 산업의 재정적 어려움은 물류 비용 및 운송 안정성에 영향을 미칠 수 있으며, 이는 소비재 및 전자상거래 기업의 공급망에 간접적인 영향을 준다.",
    "business_impact": "물류 비용 상승 및 운송 지연 가능성. 소비재 기업의 재고 관리 및 배송 계획에 차질 발생 가능성.",
    "recommended_actions": [
     "항공 물류 파트너의 재정 상태 점검",
     "대체 운송 수단 및 경로 확보 방안 검토",
     "물류 비용 변동에 따른 가격 전략 재검토"
    ],
    "confidence": 0.6
   }
  },
  {
   "id": "LIVE-007",
   "lat": 13.6004,
   "lng": 100.597,
   "title": "전직 공장 근로자, 왕실모독법 위반으로 징역 3년 선고",
   "source": "bangkokpost.com",
   "sources": [
    {
     "url": "https://www.bangkokpost.com/thailand/general/3366384/former-factory-worker-jailed-for-three-years-under-lese-majeste-law",
     "domain": "bangkokpost.com"
    }
   ],
   "region": "태국 사뭇 프라칸",
   "category": "supply_chain",
   "summary": "태국에서 전직 공장 근로자가 왕실모독법 위반으로 징역 3년을 선고받았다.",
   "impact_industries": [],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 15,
    "consumer": 20,
    "energy": 0,
    "manufacturing": 30,
    "chemical": 10
   },
   "risk_score": 30,
   "risk_level": "low",
   "prev_score": 30,
   "created_at": "2026-12-04T11:34:24.127280+00:00",
   "insight": {
    "why_it_matters": "태국의 왕실모독법 관련 사건은 현지 노동 환경 및 법적 안정성에 대한 우려를 제기하며, 이는 해당 지역에 진출한 기업의 운영 및 인력 관리에 영향을 줄 수 있다.",
    "business_impact": "태국 내 사업 운영의 법적 및 정치적 리스크 증가. 현지 인력 고용 및 관리의 어려움 증대.",
    "recommended_actions": [
     "태국 현지 법규 및 정치적 상황 모니터링 강화",
     "현지 법률 전문가와 상담하여 리스크 평가",
     "직원 행동 강령 및 윤리 교육 재점검"
    ],
    "confidence": 0.5
   }
  },
  {
   "id": "LIVE-005",
   "lat": 30.0,
   "lng": 70.0,
   "title": "미국, 이란 제재 회피 혐의로 UAE 내 파키스탄 은행 달러 거래 타겟",
   "source": "theindianawaaz.com",
   "sources": [
    {
     "url": "https://theindianawaaz.com/us-targets-pakistani-banks-dollar-operations-in-uae-over-iran-sanctions-evasion/",
     "domain": "theindianawaaz.com"
    }
   ],
   "region": "파키스탄, UAE",
   "category": "sanctions",
   "summary": "미국이 이란 제재 회피 혐의로 UAE에 있는 파키스탄 은행들의 달러 거래를 제재 대상으로 삼았다.",
   "impact_industries": [],
   "industry_scores": {
    "semiconductor": 5,
    "automotive": 10,
    "consumer": 15,
    "energy": 20,
    "manufacturing": 15,
    "chemical": 10
   },
   "risk_score": 20,
   "risk_level": "low",
   "prev_score": 20,
   "created_at": "2026-12-04T11:34:24.127280+00:00",
   "insight": {
    "why_it_matters": "미국의 제재는 특정 국가 및 금융 기관을 대상으로 하지만, 이는 국제 금융 거래의 복잡성을 증가시키고 관련 기업들의 자금 조달 및 거래에 영향을 미칠 수 있다.",
    "business_impact": "국제 금융 거래의 복잡성 증가 및 잠재적 거래 제약. 파키스탄 및 UAE와 거래하는 기업의 금융 리스크 증가.",
    "recommended_actions": [
     "제재 대상 금융 기관과의 거래 여부 재확인",
     "국제 금융 규제 변화 모니터링 강화",
     "대체 결제 수단 및 금융 채널 검토"
    ],
    "confidence": 0.7
   }
  }
 ]
};
