// 자동 생성 파일 (scripts/update_live.py) — 직접 수정하지 마세요
window.LIVE_DATA = {
 "generatedAt": "2027-01-02T03:31:48.171899+00:00",
 "window": {
  "hours": 24,
  "files": 96,
  "until": "2027-01-02T03:30:00+00:00"
 },
 "source": "GDELT 2.0 Events (15분 단위 공개 파일)",
 "model": "gemini-2.5-flash",
 "stats": {
  "matched_events": 238,
  "by_category": {
   "oil_commodity": 41,
   "maritime": 56,
   "sanctions": 66,
   "cyber": 28,
   "supply_chain": 28,
   "fx_macro": 19
  },
  "top_places": [
   "United States",
   "Canada",
   "Iran",
   "Yemen",
   "India",
   "China",
   "Russia",
   "Ukraine"
  ],
  "candidates": 30
 },
 "events": [
  {
   "id": "LIVE-002",
   "lat": 32.0,
   "lng": 53.0,
   "title": "호르무즈 해협 인근 탱커 피격 및 인도 선원 실종 사건",
   "source": "siasat.com / cnbc.com / thenationalnews.com / qatar-tribune.com / tribune.com.pk",
   "sources": [
    {
     "url": "https://www.siasat.com/two-indian-seafarers-missing-after-tanker-attack-in-strait-of-hormuz-3611440/",
     "domain": "siasat.com"
    },
    {
     "url": "https://www.cnbc.com/2027/01/01/iran-war-uk-embassy-trump-strait-hormuz-oil.html",
     "domain": "cnbc.com"
    },
    {
     "url": "https://www.thenationalnews.com/news/uae/2027/01/01/indian-consulate-in-dubai-focuses-on-safety-of-sailors-after-tanker-attack-in-strait-of-hormuz/",
     "domain": "thenationalnews.com"
    },
    {
     "url": "https://www.qatar-tribune.com/article/272417/latest-news/two-indian-seafarers-reported-missing-after-liberian-flagged-tanker-attacked-near-strait-of-hormuz",
     "domain": "qatar-tribune.com"
    },
    {
     "url": "https://tribune.com.pk/story/2648403/2-indian-seafarers-missing-after-liberia-flagged-tanker-attacked-near-strait-of-hormuz",
     "domain": "tribune.com.pk"
    }
   ],
   "region": "이란/중동",
   "category": "maritime",
   "summary": "호르무즈 해협 인근에서 라이베리아 선적 탱커가 피격당하고 선원들이 실종되는 사건이 발생하여 중동 해상 물류의 위험성이 고조되고 있습니다.",
   "impact_industries": [
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 20,
    "consumer": 30,
    "energy": 95,
    "manufacturing": 50,
    "chemical": 70
   },
   "risk_score": 95,
   "risk_level": "high",
   "prev_score": 95,
   "created_at": "2027-01-02T03:31:48.171899+00:00",
   "insight": {
    "why_it_matters": "호르무즈 해협은 글로벌 원유 및 석유화학 제품 수송의 핵심 요충지로, 해당 지역의 안보 불안은 해상 운송 차질과 유가 급등으로 직결됩니다.",
    "business_impact": "중동으로부터 원유 및 나프타 등을 수입하는 국내 에너지 및 석유화학 기업의 운송비 증가 및 공급 차질 가능성이 큽니다.",
    "recommended_actions": [
     "중동 항로를 이용하는 원유 및 원자재 선박의 운항 상황 실시간 모니터링",
     "대체 항로 및 비상 물류 조달 계획 점검",
     "해상 운송 보험료 및 할증료 변동 추이 확인"
    ],
    "confidence": 0.9
   }
  },
  {
   "id": "LIVE-001",
   "lat": 50.8333,
   "lng": 4.33333,
   "title": "유럽연합(EU)의 러시아산 LNG 전면 금지 조치 시행",
   "source": "europesun.com / bankingnews.gr / washingtonexaminer.com",
   "sources": [
    {
     "url": "http://www.europesun.com/news/279537534/what-does-the-eu-full-ban-on-russian-lng-imports-mean-for-europe",
     "domain": "europesun.com"
    },
    {
     "url": "https://www.bankingnews.gr/diethni/articles/920338/act-of-defiance-fierce-clash-over-ukraines-leadership-they-ask-for-100-f-16s-europe-completely-cuts-off-russian-lng%20title=",
     "domain": "bankingnews.gr"
    },
    {
     "url": "https://www.washingtonexaminer.com/news/world/4849642/europe-enacts-total-ban-russia-liquefied-natural-gas-major-blow-putin-war/",
     "domain": "washingtonexaminer.com"
    }
   ],
   "region": "유럽",
   "category": "sanctions",
   "summary": "유럽연합이 러시아산 액화천연가스(LNG) 수입을 전면 금지하면서 유럽 에너지 시장과 공급망에 큰 변화가 발생하고 있습니다.",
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
    "chemical": 60
   },
   "risk_score": 90,
   "risk_level": "high",
   "prev_score": 90,
   "created_at": "2027-01-02T03:31:48.171899+00:00",
   "insight": {
    "why_it_matters": "러시아산 LNG 수입 전면 금지는 유럽 내 에너지 가격 변동성을 확대시키고, 역내 제조 및 화학 산업의 에너지 비용에 직접적인 압박을 가합니다.",
    "business_impact": "유럽 수출 비중이 높은 국내 제조 및 화학 기업들의 에너지 비용 상승과 이에 따른 생산 원가 압박이 우려됩니다.",
    "recommended_actions": [
     "유럽 지역 현지 공장 및 파트너사의 에너지 조달 다변화 현황 점검",
     "에너지 가격 변동에 따른 원가 상승분 반영 여부 검토",
     "대체 에너지원 확보 관련 리스크 모니터링"
    ],
    "confidence": 0.85
   }
  },
  {
   "id": "LIVE-003",
   "lat": 35.75,
   "lng": 51.5148,
   "title": "이란 사나단지 석유화학 공장 폭발 사고 발생",
   "source": "ibtimes.com",
   "sources": [
    {
     "url": "https://www.ibtimes.com/sanandaj-petrochemical-plant-explosion-us-iran-fighting-3811515",
     "domain": "ibtimes.com"
    }
   ],
   "region": "이란",
   "category": "supply_chain",
   "summary": "이란의 사나단지 석유화학 공장에서 폭발 사고가 발생하여 현지 생산 차질과 공급망 불안이 야기되고 있습니다.",
   "impact_industries": [
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 0,
    "automotive": 10,
    "consumer": 20,
    "energy": 70,
    "manufacturing": 60,
    "chemical": 85
   },
   "risk_score": 85,
   "risk_level": "high",
   "prev_score": 85,
   "created_at": "2027-01-02T03:31:48.171899+00:00",
   "insight": {
    "why_it_matters": "중동 지역 석유화학 시설의 사고는 글로벌 기초유화제품 수급에 국지적인 차질을 줄 수 있습니다.",
    "business_impact": "일부 연관 화학 원자재의 수급 불안 및 가격 변동성에 영향을 미칠 수 있습니다.",
    "recommended_actions": [
     "이란 및 인근 지역으로부터의 화학 원자재 수입 의존도 파악",
     "대체 공급선 확보 가능 여부 사전 검토"
    ],
    "confidence": 0.75
   }
  },
  {
   "id": "LIVE-004",
   "lat": 15.3547,
   "lng": 44.2067,
   "title": "예멘 후티 반군의 사우디 에너지 시설 및 홍해 항구 공격",
   "source": "al-monitor.com / peakoil.com / tribune.com.pk",
   "sources": [
    {
     "url": "https://www.al-monitor.com/originals/2027/01/yemens-houthi-run-al-masirah-tv-says-11-killed-saudi-airstrike-north-sanaa",
     "domain": "al-monitor.com"
    },
    {
     "url": "https://peakoil.com/publicpolicy/yemens-houthis-claim-attacks-on-saudi-energy-sites-warn-red-sea-ports",
     "domain": "peakoil.com"
    },
    {
     "url": "https://tribune.com.pk/story/2648409/houthi-rebels-attacks-kill-or-injure-over-1000-civilians-in-yemens-taiz-over-nearly-5-months",
     "domain": "tribune.com.pk"
    }
   ],
   "region": "예멘",
   "category": "maritime",
   "summary": "예멘 후티 반군이 사우디아라비아의 에너지 시설과 홍해 항구를 대상으로 공격을 지속하며 물류 안보를 위협하고 있습니다.",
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
    "chemical": 60
   },
   "risk_score": 80,
   "risk_level": "high",
   "prev_score": 80,
   "created_at": "2027-01-02T03:31:48.171899+00:00",
   "insight": {
    "why_it_matters": "홍해 및 아라비아반도 인근의 지정학적 불안은 수스에나브 해협과 수에즈 운하를 잇는 글로벌 해상 물류의 우회 및 지연을 초래합니다.",
    "business_impact": "유럽 및 중동 노선을 이용하는 수출입 물류의 운송 시간 연장 및 물류비 상승으로 이어집니다.",
    "recommended_actions": [
     "홍해 경유 선박의 우회 운항 여부 및 스케줄 지연 확인",
     "물류비 상승에 따른 운송 계약 조건 점검"
    ],
    "confidence": 0.85
   }
  },
  {
   "id": "LIVE-006",
   "lat": 54.0,
   "lng": -4.0,
   "title": "영국 디젤 가격 급등에 따른 물류 비용 증가 및 식품 공급망 압박",
   "source": "mhwmagazine.co.uk",
   "sources": [
    {
     "url": "https://www.mhwmagazine.co.uk/news/diesel-price-surge-adds-2-3bn-to-uk-logistics-costs-as-food-supply-chain-faces-pressure_103363.html",
     "domain": "mhwmagazine.co.uk"
    }
   ],
   "region": "영국",
   "category": "supply_chain",
   "summary": "영국 내 디젤 가격이 급등하면서 물류 비용이 크게 늘어나고 전반적인 공급망에 비용 압박을 가하고 있습니다.",
   "impact_industries": [
    "consumer",
    "energy",
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 0,
    "automotive": 20,
    "consumer": 70,
    "energy": 50,
    "manufacturing": 40,
    "chemical": 30
   },
   "risk_score": 70,
   "risk_level": "high",
   "prev_score": 70,
   "created_at": "2027-01-02T03:31:48.171899+00:00",
   "insight": {
    "why_it_matters": "유류비 상승은 내륙 운송 비용 증가로 직결되어 소비재 및 유통 부문의 공급망 마진을 압박합니다.",
    "business_impact": "영국 및 유럽 시장에 소비재를 유통하는 기업의 현지 물류비 상승 부담이 가중됩니다.",
    "recommended_actions": [
     "영국 내 물류 파트너사와의 운송비용 계약 조건 검토",
     "현지 물류 효율화 방안 마련"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-007",
   "lat": 28.6,
   "lng": 77.2,
   "title": "구글, AI 모델 코드 유출 등 사이버 침해 사고 보고",
   "source": "orissapost.com",
   "sources": [
    {
     "url": "https://www.orissapost.com/google-reports-cyber-intrusion-says-attacker-copied-code-from-two-gemini-ai-models/",
     "domain": "orissapost.com"
    }
   ],
   "region": "인도/글로벌",
   "category": "cyber",
   "summary": "구글이 AI 모델 관련 코드가 외부로 유출되는 사이버 침해 사고를 보고하며 기술 보안 이슈가 부각되었습니다.",
   "impact_industries": [
    "semiconductor"
   ],
   "industry_scores": {
    "semiconductor": 40,
    "automotive": 20,
    "consumer": 20,
    "energy": 10,
    "manufacturing": 20,
    "chemical": 10
   },
   "risk_score": 40,
   "risk_level": "medium",
   "prev_score": 40,
   "created_at": "2027-01-02T03:31:48.171899+00:00",
   "insight": {
    "why_it_matters": "글로벌 빅테크 기업의 AI 자산 및 소스코드 침해 사고는 첨단 기술 보호 및 지식재산권 보안의 중요성을 환기합니다.",
    "business_impact": "AI 및 소프트웨어를 활용하는 제조·IT 기업들의 자체 보안 수준 점검 및 공급망 내 기술 유출 방지 필요성이 커집니다.",
    "recommended_actions": [
     "사내 AI 활용 시스템 및 핵심 소스코드 접근 권한 보안 점검",
     "외부 협력사의 보안 취약점 사전 진단"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-005",
   "lat": 43.8886,
   "lng": 143.637,
   "title": "일본 미즈호 은행의 온라인 뱅킹 장기 중단 및 사이버 경보",
   "source": "investmentwatchblog.com",
   "sources": [
    {
     "url": "https://www.investmentwatchblog.com/japans-mizuho-shuts-down-online-banking-for-54-hours-cyber-warnings-hit-financial-institutions-days-earlier/",
     "domain": "investmentwatchblog.com"
    }
   ],
   "region": "일본",
   "category": "cyber",
   "summary": "일본 미즈호 은행이 온라인 뱅킹 서비스를 장시간 중단하였으며, 금융권을 중심으로 사이버 위협 경보가 확산되고 있습니다.",
   "impact_industries": [],
   "industry_scores": {
    "semiconductor": 30,
    "automotive": 30,
    "consumer": 20,
    "energy": 10,
    "manufacturing": 20,
    "chemical": 10
   },
   "risk_score": 30,
   "risk_level": "low",
   "prev_score": 30,
   "created_at": "2027-01-02T03:31:48.171899+00:00",
   "insight": {
    "why_it_matters": "주요 금융 기관의 시스템 중단과 사이버 위협은 한일 간 자금 결제 및 금융 거래의 안정성에 일시적인 차질을 줄 수 있습니다.",
    "business_impact": "일본 현지 법인 및 파트너사와의 대금 결제 및 자금 송금 과정에서 모니터링 강화가 필요합니다.",
    "recommended_actions": [
     "일본 현지 금융 거래 및 송금 시스템의 정상 작동 여부 확인",
     "사이버 보안 및 내부 IT 시스템 취약점 점검"
    ],
    "confidence": 0.75
   }
  }
 ]
};
