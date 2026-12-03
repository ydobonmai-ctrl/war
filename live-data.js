// 자동 생성 파일 (scripts/update_live.py) — 직접 수정하지 마세요
window.LIVE_DATA = {
 "generatedAt": "2026-12-03T22:09:46.000216+00:00",
 "window": {
  "hours": 24,
  "files": 95,
  "until": "2026-12-03T22:15:00+00:00"
 },
 "source": "GDELT 2.0 Events (15분 단위 공개 파일)",
 "model": "gemini-2.5-flash-lite",
 "stats": {
  "matched_events": 593,
  "by_category": {
   "sanctions": 67,
   "supply_chain": 122,
   "maritime": 264,
   "cyber": 44,
   "oil_commodity": 48,
   "fx_macro": 48
  },
  "top_places": [
   "United States",
   "Saudi Arabia",
   "Iran",
   "United Kingdom",
   "China",
   "Yemen",
   "Russia",
   "India"
  ],
  "candidates": 30
 },
 "events": [
  {
   "id": "LIVE-005",
   "lat": 32.0,
   "lng": 53.0,
   "title": "미국 비축유 급감 및 우크라이나, 러시아 정유 시설 타격",
   "source": "kktv.com / news.az",
   "sources": [
    {
     "url": "https://www.kktv.com/us-news/us-emergency-oil-stockpile-plunges-to-lows-not-seen-since-1982",
     "domain": "kktv.com"
    },
    {
     "url": "https://news.az/news/ukraine-strikes-major-russian-oil-refinery-deep-inside-tatarstan",
     "domain": "news.az"
    }
   ],
   "region": "Iran",
   "category": "oil_commodity",
   "summary": "미국의 전략 비축유가 1982년 이후 최저 수준으로 급감했으며, 우크라이나는 러시아 타타르스탄 내 주요 정유 시설을 타격했다. 이는 국제 유가 상승 압력과 에너지 공급 불안정성을 심화시킬 수 있다.",
   "impact_industries": [
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 20,
    "consumer": 30,
    "energy": 90,
    "manufacturing": 40,
    "chemical": 50
   },
   "risk_score": 90,
   "risk_level": "high",
   "prev_score": 90,
   "created_at": "2026-12-03T22:09:46.000216+00:00",
   "insight": {
    "why_it_matters": "주요 산유국의 생산 차질 및 비축유 감소는 국제 유가 급등을 유발하고, 에너지 집약적 산업의 비용 부담을 가중시킨다.",
    "business_impact": "원유 가격 상승 및 변동성 확대, 에너지 비용 증가로 인한 수익성 악화.",
    "recommended_actions": [
     "원유 및 석유 제품 가격 변동 추이 면밀히 모니터링",
     "에너지 효율 개선 및 대체 에너지원 확보 방안 검토",
     "장기 공급 계약 조건 재검토 및 위험 분산"
    ],
    "confidence": 0.9
   }
  },
  {
   "id": "LIVE-002",
   "lat": 46.0,
   "lng": 2.0,
   "title": "포드, 2028년 중반까지 2,300명 일자리 감축하며 쾰른 공장 폐쇄",
   "source": "oklahomastar.com",
   "sources": [
    {
     "url": "http://www.oklahomastar.com/news/279477884/ford-to-close-cologne-plant-cutting-2-300-jobs-by-mid-2028",
     "domain": "oklahomastar.com"
    }
   ],
   "region": "France",
   "category": "supply_chain",
   "summary": "포드가 프랑스 쾰른 공장에서 2028년 중반까지 2,300개의 일자리를 줄이며 공장을 폐쇄할 예정이다. 이는 자동차 산업의 구조 조정 및 고용 시장에 영향을 미칠 것이다.",
   "impact_industries": [
    "automotive",
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 5,
    "automotive": 70,
    "consumer": 20,
    "energy": 5,
    "manufacturing": 60,
    "chemical": 10
   },
   "risk_score": 70,
   "risk_level": "high",
   "prev_score": 70,
   "created_at": "2026-12-03T22:09:46.000216+00:00",
   "insight": {
    "why_it_matters": "주요 자동차 제조업체의 생산 시설 폐쇄는 부품 공급업체 및 관련 산업에 연쇄적인 영향을 미칠 수 있다.",
    "business_impact": "자동차 부품 공급망의 재편, 관련 협력업체의 사업 조정 필요.",
    "recommended_actions": [
     "포드 공급망 내 주요 부품 공급 현황 재점검",
     "대체 생산 또는 공급처 확보 방안 검토",
     "해당 지역 고용 시장 변화 추이 모니터링"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-003",
   "lat": 47.0,
   "lng": 8.0,
   "title": "사이버 위험이 세계 금융 감시망보다 빠르게 발전하고 있으며, 랜섬웨어 공격 기록적인 11월",
   "source": "northerndailyleader.com.au / winnipegfreepress.com / cityam.com / infosecurity-m",
   "sources": [
    {
     "url": "https://www.northerndailyleader.com.au/story/9403044/cyber-risks-moving-too-fast-for-world-finance-watchdogs/",
     "domain": "northerndailyleader.com.au"
    },
    {
     "url": "https://www.winnipegfreepress.com/business/2026/12/03/nunavut-declares-state-of-emergency-in-rankin-inlet-over-power-outages",
     "domain": "winnipegfreepress.com"
    },
    {
     "url": "https://www.cityam.com/uk-banks-brace-for-cyber-security-shift-after-tech-giants-sound-alarm/",
     "domain": "cityam.com"
    },
    {
     "url": "https://www.infosecurity-magazine.com/news/ransomware-attacks-record-november/",
     "domain": "infosecurity-magazine.com"
    }
   ],
   "region": "Switzerland",
   "category": "cyber",
   "summary": "사이버 위험이 세계 금융 감시 체계의 대응 속도를 넘어서고 있으며, 특히 11월에는 랜섬웨어 공격이 기록적인 수준을 보였다. 이는 금융 시스템 및 기업의 사이버 보안에 대한 심각한 위협을 나타낸다.",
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
    "automotive": 50,
    "consumer": 70,
    "energy": 50,
    "manufacturing": 60,
    "chemical": 50
   },
   "risk_score": 70,
   "risk_level": "high",
   "prev_score": 70,
   "created_at": "2026-12-03T22:09:46.000216+00:00",
   "insight": {
    "why_it_matters": "사이버 공격은 기업의 운영 중단, 데이터 유출, 재정적 손실을 초래하며, 특히 금융 및 주요 인프라 부문에 치명적이다.",
    "business_impact": "기업의 사이버 보안 투자 확대 필요, 데이터 보호 및 복구 시스템 강화 요구.",
    "recommended_actions": [
     "최신 사이버 위협 동향 및 취약점 정보 업데이트",
     "전사적 사이버 보안 교육 및 훈련 강화",
     "사고 대응 계획(IRP) 검토 및 모의 훈련 실시"
    ],
    "confidence": 0.9
   }
  },
  {
   "id": "LIVE-004",
   "lat": 32.0,
   "lng": 53.0,
   "title": "후티 반군의 미사일 공격으로 사우디아라비아에서 시리아 군인 사망 및 부상",
   "source": "winnipegfreepress.com / ksat.com / tribune.com.pk / maitlandmercury.com.au / ibt",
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
     "url": "https://tribune.com.pk/story/2643742/fo-condemns-attempted-houthi-missile-attack-on-riyadh-office-tower",
     "domain": "tribune.com.pk"
    },
    {
     "url": "https://www.maitlandmercury.com.au/story/9403043/navy-chief-among-four-syrian-officers-killed-by-houthis/",
     "domain": "maitlandmercury.com.au"
    },
    {
     "url": "https://www.ibtimes.com/houthi-strike-kills-syrian-troops-saudi-base-3810468",
     "domain": "ibtimes.com"
    }
   ],
   "region": "Saudi Arabia",
   "category": "maritime",
   "summary": "예멘 후티 반군이 사우디아라비아를 겨냥한 미사일 공격을 감행하여 시리아 군인 사상자가 발생했다. 이는 중동 지역의 지정학적 긴장 고조와 해상 운송로의 안전에 대한 우려를 증폭시킨다.",
   "impact_industries": [
    "energy"
   ],
   "industry_scores": {
    "semiconductor": 5,
    "automotive": 10,
    "consumer": 15,
    "energy": 60,
    "manufacturing": 20,
    "chemical": 10
   },
   "risk_score": 60,
   "risk_level": "medium",
   "prev_score": 60,
   "created_at": "2026-12-03T22:09:46.000216+00:00",
   "insight": {
    "why_it_matters": "중동 지역의 군사적 충돌은 에너지 공급망에 직접적인 영향을 미치며, 해상 운송로의 불안정성을 야기한다.",
    "business_impact": "유가 변동성 확대, 홍해 및 주변 해역 운송 경로의 위험 증가.",
    "recommended_actions": [
     "홍해 및 관련 해역 운송 경로의 위험도 재평가",
     "대체 운송 경로 확보 및 물류 비용 변동성 관리",
     "에너지 공급망의 잠재적 차질 대비"
    ],
    "confidence": 0.85
   }
  },
  {
   "id": "LIVE-008",
   "lat": 35.0,
   "lng": 105.0,
   "title": "중국 소형 게이밍 태블릿, 강력한 내수 시장 및 보조금에 힘입어 국내 시장에 집중",
   "source": "kenya-today.com",
   "sources": [
    {
     "url": "https://kenya-today.com/report-chinas-small-gaming-tablets-remain-largely-domestic-amid-strong-local-market-and-subsidies-37607/",
     "domain": "kenya-today.com"
    }
   ],
   "region": "China",
   "category": "fx_macro",
   "summary": "중국의 소형 게이밍 태블릿은 강력한 내수 시장과 정부 보조금에 힘입어 주로 국내 시장에 집중하고 있다. 이는 글로벌 시장에서의 경쟁 구도 및 환율 변동에 영향을 줄 수 있다.",
   "impact_industries": [
    "consumer"
   ],
   "industry_scores": {
    "semiconductor": 30,
    "automotive": 5,
    "consumer": 50,
    "energy": 5,
    "manufacturing": 20,
    "chemical": 5
   },
   "risk_score": 50,
   "risk_level": "medium",
   "prev_score": 50,
   "created_at": "2026-12-03T22:09:46.000216+00:00",
   "insight": {
    "why_it_matters": "특정 국가의 강력한 내수 시장 집중은 글로벌 공급망 및 가격 결정에 영향을 미칠 수 있으며, 환율 변동은 수출입 기업의 수익성에 직접적인 영향을 준다.",
    "business_impact": "중국 내수 시장 경쟁 심화, 환율 변동에 따른 수익성 변동성 증가.",
    "recommended_actions": [
     "중국 내수 시장 동향 및 소비자 선호도 변화 분석",
     "환율 변동 위험 관리 전략 강화",
     "중국 시장 진출 또는 철수 전략 재검토"
    ],
    "confidence": 0.65
   }
  },
  {
   "id": "LIVE-007",
   "lat": 24.0,
   "lng": 90.0,
   "title": "미국, ICC 제재 및 새로운 301 관세 부과 가능성",
   "source": "natlawreview.com / cantechletter.com / dutchnews.nl",
   "sources": [
    {
     "url": "https://natlawreview.com/article/ustrs-new-proposed-section-301-tariffs-effectively-recreate-ieepa-tariffs-65",
     "domain": "natlawreview.com"
    },
    {
     "url": "https://www.cantechletter.com/newswires/decision-notice-ciro-sanctions-michael-jordan-macdonnell/",
     "domain": "cantechletter.com"
    },
    {
     "url": "https://www.dutchnews.nl/2026/12/berendsen-says-netherlands-will-fight-us-sanctions-against-icc/",
     "domain": "dutchnews.nl"
    }
   ],
   "region": "Bangladesh",
   "category": "sanctions",
   "summary": "미국이 국제형사재판소(ICC)에 대한 제재를 고려하고 있으며, 새로운 301 관세 부과 가능성도 제기되었다. 이는 국제 무역 및 제재 동향에 큰 영향을 미칠 수 있다.",
   "impact_industries": [
    "semiconductor",
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 40,
    "automotive": 30,
    "consumer": 35,
    "energy": 20,
    "manufacturing": 45,
    "chemical": 30
   },
   "risk_score": 45,
   "risk_level": "medium",
   "prev_score": 45,
   "created_at": "2026-12-03T22:09:46.000216+00:00",
   "insight": {
    "why_it_matters": "미국의 새로운 관세 부과는 수입 제품의 가격 상승을 유발하고, 관련 산업의 경쟁력에 영향을 미친다. 또한, 국제기구에 대한 제재는 외교적 마찰을 야기할 수 있다.",
    "business_impact": "수입 원자재 및 부품 가격 상승, 수출 경쟁력 약화 가능성, 공급망 재편 압력.",
    "recommended_actions": [
     "미국 무역 정책 변화 및 신규 관세 부과 동향 모니터링",
     "수입 의존도가 높은 품목의 대체 공급선 확보",
     "국제 정세 변화에 따른 사업 전략 유연성 확보"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-001",
   "lat": 53.5,
   "lng": -2.21667,
   "title": "팔레스타인 행동 지지자들이 영국 공장에서 침입 혐의로 유죄 판결",
   "source": "somersetcountygazette.co.uk / newarkadvertiser.co.uk / thenational.scot",
   "sources": [
    {
     "url": "https://www.somersetcountygazette.co.uk/news/national/26786318.palestine-action-supporters-guilty-kent-factory-break-in/",
     "domain": "somersetcountygazette.co.uk"
    },
    {
     "url": "https://www.newarkadvertiser.co.uk/national/palestine-action-supporters-guilty-over-kent-factory-break-in-175102/",
     "domain": "newarkadvertiser.co.uk"
    },
    {
     "url": "https://www.thenational.scot/news/26787684.edinburgh-woman-found-guilty-palestine-action-kent-factory-raid/",
     "domain": "thenational.scot"
    }
   ],
   "region": "United Kingdom",
   "category": "supply_chain",
   "summary": "팔레스타인 행동 지지자들이 영국 켄트 공장에 침입한 혐의로 유죄 판결을 받았다. 이 사건은 공급망 보안 및 시위대의 활동에 대한 우려를 제기한다.",
   "impact_industries": [
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 20,
    "consumer": 30,
    "energy": 5,
    "manufacturing": 40,
    "chemical": 15
   },
   "risk_score": 40,
   "risk_level": "medium",
   "prev_score": 40,
   "created_at": "2026-12-03T22:09:46.000216+00:00",
   "insight": {
    "why_it_matters": "공장 침입은 생산 중단 및 공급망 차질을 초래할 수 있으며, 이는 제조업체에 직접적인 영향을 미친다.",
    "business_impact": "생산 시설의 보안 강화 필요성 증대, 잠재적인 공급망 중단 위험.",
    "recommended_actions": [
     "공장 보안 시스템 점검 및 강화",
     "공급망 파트너와의 비상 연락망 재확인",
     "유사 시위 발생 시 대응 계획 수립"
    ],
    "confidence": 0.7
   }
  },
  {
   "id": "LIVE-006",
   "lat": 31.7667,
   "lng": 35.2333,
   "title": "프랑스 극우 대선 후보, 당선 시 팔레스타인 인정 철회 시사",
   "source": "middleeasteye.net",
   "sources": [
    {
     "url": "https://www.middleeasteye.net/news/far-right-french-presidential-candidate-le-pen-revoke-recognition-palestine-if-elected",
     "domain": "middleeasteye.net"
    }
   ],
   "region": "Israel",
   "category": "sanctions",
   "summary": "프랑스의 극우 대선 후보가 당선될 경우 팔레스타인 인정을 철회할 가능성을 내비쳤다. 이는 중동 지역의 외교적 관계 및 국제 사회의 제재 동향에 영향을 줄 수 있다.",
   "impact_industries": [],
   "industry_scores": {
    "semiconductor": 5,
    "automotive": 5,
    "consumer": 10,
    "energy": 15,
    "manufacturing": 10,
    "chemical": 5
   },
   "risk_score": 15,
   "risk_level": "low",
   "prev_score": 15,
   "created_at": "2026-12-03T22:09:46.000216+00:00",
   "insight": {
    "why_it_matters": "주요국의 외교 정책 변화는 국제 관계 및 무역 제재에 영향을 미칠 수 있으며, 이는 특정 국가와의 거래에 영향을 줄 수 있다.",
    "business_impact": "중동 지역 관련 사업의 불확실성 증대, 잠재적 무역 제한 조치 가능성.",
    "recommended_actions": [
     "프랑스 및 중동 지역 관련 외교 정책 변화 주시",
     "해당 지역 관련 사업의 리스크 평가 재실시",
     "대체 시장 또는 파트너십 확보 방안 모색"
    ],
    "confidence": 0.6
   }
  }
 ]
};
