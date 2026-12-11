// 자동 생성 파일 (scripts/update_live.py) — 직접 수정하지 마세요
window.LIVE_DATA = {
 "generatedAt": "2026-12-11T12:06:58.541683+00:00",
 "window": {
  "hours": 24,
  "files": 95,
  "until": "2026-12-11T12:15:00+00:00"
 },
 "source": "GDELT 2.0 Events (15분 단위 공개 파일)",
 "model": "gemini-2.5-flash",
 "stats": {
  "matched_events": 379,
  "by_category": {
   "maritime": 74,
   "oil_commodity": 70,
   "supply_chain": 66,
   "fx_macro": 52,
   "sanctions": 60,
   "cyber": 57
  },
  "top_places": [
   "United States",
   "Iran",
   "United Kingdom",
   "India",
   "Saudi Arabia",
   "China",
   "Israel",
   "Australia"
  ],
  "candidates": 30
 },
 "events": [
  {
   "id": "LIVE-001",
   "lat": 39.9289,
   "lng": 116.388,
   "title": "미국의 대중국 국방 법안 및 엔비디아 AI 칩 우회 유출 논란",
   "source": "theepochtimes.com / foxbusiness.com",
   "sources": [
    {
     "url": "https://www.theepochtimes.com/epochtv/defense-bill-targets-china-backs-taiwan-black-market-prices-for-nvidia-chips-soar-in-china-6135428",
     "domain": "theepochtimes.com"
    },
    {
     "url": "https://www.foxbusiness.com/politics/nvidia-ceo-jensen-huang-apologizes-affair-says-chips-diverted-china-house-intel-briefing",
     "domain": "foxbusiness.com"
    }
   ],
   "region": "중국",
   "category": "supply_chain",
   "summary": "미국의 대중국 견제 국방 법안 추진과 함께 엔비디아 칩의 대중국 우회 유출 및 블랙마켓 가격 급등 문제가 불거짐.",
   "impact_industries": [
    "semiconductor",
    "automotive",
    "consumer",
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 90,
    "automotive": 60,
    "consumer": 40,
    "energy": 30,
    "manufacturing": 70,
    "chemical": 20
   },
   "risk_score": 90,
   "risk_level": "high",
   "prev_score": 90,
   "created_at": "2026-12-11T12:06:58.541683+00:00",
   "insight": {
    "why_it_matters": "반도체 공급망 통제 강화 및 첨단 칩 유통 경로에 대한 규제가 심화되면서 관련 장비 및 부품 수급에 변동성이 커지고 있음.",
    "business_impact": "국내 반도체 및 연관 제조업체는 대중국 수출 통제 정책 변화와 글로벌 반도체 가격 변동을 모니터링해야 함.",
    "recommended_actions": [
     "대중국 반도체 수출 통제 규정 변화 모니터링",
     "첨단 반도체 및 관련 부품의 대체 공급망 점검",
     "블랙마켓 가격 동향 및 우회 유출 리스크 파악"
    ],
    "confidence": 0.85
   }
  },
  {
   "id": "LIVE-008",
   "lat": 38.8951,
   "lng": -77.0364,
   "title": "미 해군의 이란산 원유 수출 해상 통제 및 수익 차단",
   "source": "dailytimes.com.pk",
   "sources": [
    {
     "url": "https://dailytimes.com.pk/1594348/us-naval-blockade-choked-off-over-35bn-in-iranian-oil-revenue/",
     "domain": "dailytimes.com.pk"
    }
   ],
   "region": "미국",
   "category": "oil_commodity",
   "summary": "미 해군이 이란산 원유 수출을 해상에서 봉쇄하여 대규모 원유 관련 수익 흐름에 타격을 줌.",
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
   "created_at": "2026-12-11T12:06:58.541683+00:00",
   "insight": {
    "why_it_matters": "중동 해상에서의 원유 통제 강화는 글로벌 원유 수급 및 유가 변동성에 직접적인 압박 요인으로 작용.",
    "business_impact": "에너지 가격 변동성에 민감한 제조업 및 석유화학 기업의 원가 관리 부담 가중.",
    "recommended_actions": [
     "글로벌 유가 및 중동 원유 수급 동향 모니터링",
     "유가 변동에 따른 에너지 비용 헤지 방안 검토",
     "원자재 가격 상승 대비 대체 공급선 확보"
    ],
    "confidence": 0.85
   }
  },
  {
   "id": "LIVE-002",
   "lat": 40.0,
   "lng": 45.0,
   "title": "이란 내 에너지 절감을 위한 학교 및 대학 운영 중단",
   "source": "ariananews.af / english.aawsat.com",
   "sources": [
    {
     "url": "https://www.ariananews.af/iranian-province-closes-schools-universities-to-save-energy/",
     "domain": "ariananews.af"
    },
    {
     "url": "https://english.aawsat.com/world/5351468-iranian-provinces-close-schools-universities-save-energy",
     "domain": "english.aawsat.com"
    }
   ],
   "region": "이란",
   "category": "oil_commodity",
   "summary": "이란 내 에너지 부족 대응을 위해 각 지방의 학교와 대학 등 교육시설이 운영을 중단함.",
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
   "created_at": "2026-12-11T12:06:58.541683+00:00",
   "insight": {
    "why_it_matters": "중동 지역의 에너지 수급 불안정은 글로벌 원유 및 석유화학 원자재 가격 변동성으로 이어질 수 있음.",
    "business_impact": "에너지 다소비 업종 및 석유화학 관련 국내 기업의 원가 부담 변동 가능성 점검 필요.",
    "recommended_actions": [
     "중동 지역 원유 및 에너지 수급 동향 확인",
     "석유화학 원자재 가격 변동에 따른 재고 정책 점검",
     "에너지 비용 상승 대비 리스크 관리 방안 수립"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-005",
   "lat": 54.0,
   "lng": -4.0,
   "title": "호주·영국 등 글로벌 사이버 위협 증가 및 테스코 사이버 공격",
   "source": "lbc.co.uk / arabnews.com / newstalkzb.co.nz",
   "sources": [
    {
     "url": "https://www.lbc.co.uk/article/tesco-delivery-whoosh-cyber-attack-5HjdpJK_2/",
     "domain": "lbc.co.uk"
    },
    {
     "url": "https://www.arabnews.com/world/australia-says-cyber-threats-accelerated-by-ai-after-major-hacks-3016068",
     "domain": "arabnews.com"
    },
    {
     "url": "https://www.newstalkzb.co.nz/news/business/reserve-bank-recommends-kiwis-have-accounts-with-two-banks-as-cyber-incidents-rise/",
     "domain": "newstalkzb.co.nz"
    }
   ],
   "region": "영국 및 호주",
   "category": "cyber",
   "summary": "영국 테스코 관련 사이버 공격 발생 및 호주·영국 등에서 AI 기반 사이버 위협 가속화와 금융권 보안 권고 조치가 이어짐.",
   "impact_industries": [
    "consumer",
    "energy",
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 30,
    "automotive": 30,
    "consumer": 70,
    "energy": 40,
    "manufacturing": 50,
    "chemical": 30
   },
   "risk_score": 70,
   "risk_level": "high",
   "prev_score": 70,
   "created_at": "2026-12-11T12:06:58.541683+00:00",
   "insight": {
    "why_it_matters": "유통 및 기업망을 타깃으로 한 사이버 공격이 증가함에 따라 IT 및 공급망 데이터 보안 강화 필요.",
    "business_impact": "글로벌 유통망 및 파트너사의 시스템 장애로 인한 물류·주문 처리 지연 리스크 관리 필요.",
    "recommended_actions": [
     "기업 내부 및 공급망 파트너사 IT 보안 시스템 점검",
     "사이버 침해 사고 대응 매뉴얼 재확인",
     "주요 협력업체 보안 수준 모니터링"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-006",
   "lat": 49.0,
   "lng": 32.0,
   "title": "캐나다 및 유럽 국가들의 대테러 및 이란 연계 제재 확대",
   "source": "theyeshivaworld.com / pajhwok.com",
   "sources": [
    {
     "url": "https://www.theyeshivaworld.com/news/israel-news/2635043/terror-sanctions-nine-european-countries-join-eu-measures-targeting-hamas-and-islamic-jihad.html",
     "domain": "theyeshivaworld.com"
    },
    {
     "url": "https://pajhwok.com/2026/12/11/canada-sanctions-5-iranian-nationals-2-mentities/",
     "domain": "pajhwok.com"
    }
   ],
   "region": "캐나다 및 유럽",
   "category": "sanctions",
   "summary": "유럽 국가들과 캐나다가 각각 하마스 및 이란 연계 개인과 단체를 대상으로 한 신규 제재 조치를 단행함.",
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
   "created_at": "2026-12-11T12:06:58.541683+00:00",
   "insight": {
    "why_it_matters": "서방 진영의 대이란 및 관련 세력에 대한 제재 확대로 인해 글로벌 무역 및 금융 거래 시 컴플라이언스 리스크 증가.",
    "business_impact": "중동 관련 거래나 제재 대상 국가 연계 공급망을 가진 기업의 철저한 컴플라이언스 검증 필요.",
    "recommended_actions": [
     "신규 제재 대상자 명단과 거래처 대조 작업 수행",
     "이란 및 연관 지역 관련 수출입 컴플라이언스 점검",
     "금융 거래 시 제재 저촉 여부 확인"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-004",
   "lat": 51.9928,
   "lng": -4.97361,
   "title": "영국 해안 선박 좌초 사고 및 타밀나두 항만 사이클론 경보",
   "source": "dailymail.com / moneycontrol.com",
   "sources": [
    {
     "url": "https://www.dailymail.com/news/article-16362171/Ship-crashed-rocks-British-coast-chief-officer-fell-asleep-wheel.html",
     "domain": "dailymail.com"
    },
    {
     "url": "https://www.moneycontrol.com/city/cyclone-kaani-storm-warning-hoisted-at-tamil-nadu-port-as-system-moves-towards-maldives-article-14101637.html",
     "domain": "moneycontrol.com"
    }
   ],
   "region": "영국 및 인도",
   "category": "maritime",
   "summary": "영국 연안에서 선박 좌초 사고가 발생하고 인도 타밀나두 항만에 사이클론 경보가 내려지는 등 해상 물류 차질 요인 발생.",
   "impact_industries": [
    "automotive",
    "consumer",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 20,
    "automotive": 40,
    "consumer": 50,
    "energy": 30,
    "manufacturing": 60,
    "chemical": 40
   },
   "risk_score": 60,
   "risk_level": "medium",
   "prev_score": 60,
   "created_at": "2026-12-11T12:06:58.541683+00:00",
   "insight": {
    "why_it_matters": "기상 악화 및 해상 사고로 인해 주요 해상 운송 경로의 일시적 지연 및 물류비용 변동 가능성 존재.",
    "business_impact": "해당 지역을 경유하는 원자재 및 완제품 선적 일정에 지연 발생 가능성 대비 필요.",
    "recommended_actions": [
     "영국 및 인도 인근 해상 운송 노선 운항 상황 점검",
     "기상 악화 지역 화물의 대체 운송편 확인",
     "해상 보험 및 물류 지연 보상 규정 검토"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-003",
   "lat": 57.7333,
   "lng": 25.3333,
   "title": "라트비아의 러시아산 곡물 환적 금지로 인한 경제적 손실 우려",
   "source": "sb.by",
   "sources": [
    {
     "url": "https://www.sb.by/en/latvia-may-lose-up-to-2-5bn-euros-due-to-ban-on-grain-transit-from-russia.html",
     "domain": "sb.by"
    }
   ],
   "region": "라트비아",
   "category": "oil_commodity",
   "summary": "라트비아가 러시아산 곡물 환적 금지 조치로 인해 경제적 타격을 입을 수 있는 상황이 발생함.",
   "impact_industries": [
    "consumer"
   ],
   "industry_scores": {
    "semiconductor": 0,
    "automotive": 10,
    "consumer": 40,
    "energy": 20,
    "manufacturing": 30,
    "chemical": 10
   },
   "risk_score": 40,
   "risk_level": "medium",
   "prev_score": 40,
   "created_at": "2026-12-11T12:06:58.541683+00:00",
   "insight": {
    "why_it_matters": "유럽 내 물류 및 곡물 통제 조치가 강화되면서 특정 지역의 물류 경로 변경 및 비용 상승 발생 가능.",
    "business_impact": "유럽 노선 물류 및 관련 농산물·식품 공급망의 간접적 영향 파악 필요.",
    "recommended_actions": [
     "유럽 지역 곡물 및 물류 관련 제재 동향 확인",
     "대체 물류 경로 및 공급망 리스크 점검"
    ],
    "confidence": 0.75
   }
  },
  {
   "id": "LIVE-007",
   "lat": 8.98333,
   "lng": 79.9,
   "title": "스리랑카 해군의 인도 어선 나포 등 해역 갈등 발생",
   "source": "newstodaynet.com / colombogazette.com / lankanewspapers.com",
   "sources": [
    {
     "url": "https://newstodaynet.com/2026/12/11/sri-lankan-navy-arrests-11-pamban-fishermen/",
     "domain": "newstodaynet.com"
    },
    {
     "url": "http://colombogazette.com/2026/12/11/navy-seizes-indian-fishing-trawler-and-11-fishermen-in-sri-lankan-waters-south-of-mannar",
     "domain": "colombogazette.com"
    },
    {
     "url": "https://www.lankanewspapers.com/2026/12/11/sri-lanka-navy-apprehends-11-indian-fishermen-caught-poaching-in-territorial-waters",
     "domain": "lankanewspapers.com"
    }
   ],
   "region": "스리랑카",
   "category": "maritime",
   "summary": "스리랑카 해군이 자국 영해 내에서 조업하던 인도 어선과 어민들을 잇따라 체포하며 해역 내 긴장이 고조됨.",
   "impact_industries": [],
   "industry_scores": {
    "semiconductor": 0,
    "automotive": 10,
    "consumer": 20,
    "energy": 10,
    "manufacturing": 20,
    "chemical": 10
   },
   "risk_score": 20,
   "risk_level": "low",
   "prev_score": 20,
   "created_at": "2026-12-11T12:06:58.541683+00:00",
   "insight": {
    "why_it_matters": "남아시아 해역의 국지적 갈등으로 인해 해당 해역 주변의 어업 및 인근 물류 환경에 국소적 영향 발생 가능.",
    "business_impact": "해당 지역의 직접적인 공급망 영향은 낮으나 인근 해상 안전 상황 모니터링 필요.",
    "recommended_actions": [
     "남아시아 해역 선박 운항 안전 정보 확인",
     "인근 항만 이용 화물의 통관 및 입출항 지연 여부 모니터링"
    ],
    "confidence": 0.7
   }
  }
 ]
};
