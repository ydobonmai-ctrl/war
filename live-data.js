// 자동 생성 파일 (scripts/update_live.py) — 직접 수정하지 마세요
window.LIVE_DATA = {
 "generatedAt": "2026-12-12T12:21:38.945691+00:00",
 "window": {
  "hours": 24,
  "files": 96,
  "until": "2026-12-12T12:30:00+00:00"
 },
 "source": "GDELT 2.0 Events (15분 단위 공개 파일)",
 "model": "gemini-2.5-flash-lite",
 "stats": {
  "matched_events": 421,
  "by_category": {
   "maritime": 146,
   "supply_chain": 59,
   "sanctions": 81,
   "cyber": 30,
   "oil_commodity": 56,
   "fx_macro": 49
  },
  "top_places": [
   "United States",
   "Yemen",
   "Iran",
   "United Kingdom",
   "China",
   "Saudi Arabia",
   "Israel",
   "Russia"
  ],
  "candidates": 30
 },
 "events": [
  {
   "id": "LIVE-001",
   "lat": 44.8186,
   "lng": 20.4681,
   "title": "세르비아 화학 공장 폭발 사고",
   "source": "dailymail.com / hurriyetdailynews.com / winnipegfreepress.com",
   "sources": [
    {
     "url": "https://www.dailymail.com/news/article-16364331/Massive-explosion-levels-Serbian-chemical-factory-apocalyptic-scenes-fires-rage-night-hundreds-rushed-hospital.html",
     "domain": "dailymail.com"
    },
    {
     "url": "https://www.hurriyetdailynews.com/hundreds-injured-in-deadly-explosions-at-serbian-factory-230468",
     "domain": "hurriyetdailynews.com"
    },
    {
     "url": "https://www.winnipegfreepress.com/world/2026/12/12/a-huge-blast-at-a-serbian-explosives-factory-injures-many-forcing-evacuations",
     "domain": "winnipegfreepress.com"
    }
   ],
   "region": "세르비아",
   "category": "supply_chain",
   "summary": "세르비아의 한 화학 공장에서 연쇄 폭발이 발생하여 수백 명이 부상하고 수백 명이 병원으로 이송되었다. 이 사고로 인해 공장 가동이 중단되었으며, 주변 지역의 대피령이 내려졌다.",
   "impact_industries": [
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 20,
    "consumer": 30,
    "energy": 10,
    "manufacturing": 80,
    "chemical": 90
   },
   "risk_score": 90,
   "risk_level": "high",
   "prev_score": 90,
   "created_at": "2026-12-12T12:21:38.945691+00:00",
   "insight": {
    "why_it_matters": "세르비아의 주요 화학 제품 생산 시설에서 발생한 대규모 폭발 사고는 해당 공장의 생산 능력에 직접적인 타격을 주며, 관련 화학 물질의 공급망에 차질을 야기할 수 있다. 또한, 폭발 원인에 대한 조사와 안전 규정 강화는 향후 유사 시설 운영에 영향을 미칠 수 있다.",
    "business_impact": "화학 제품 공급망의 불안정성 증대, 원자재 조달의 어려움, 생산 비용 상승 가능성.",
    "recommended_actions": [
     "세르비아 화학 공장 폭발 사고 관련 원자재 공급처 재확인",
     "대체 공급처 확보 방안 검토",
     "유사 화학 물질 취급 공장의 안전 관리 현황 점검"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-005",
   "lat": 53.2,
   "lng": 50.15,
   "title": "러시아 정유 시설 타격 및 이란 에너지 위기 심화",
   "source": "peakoil.com / algemeiner.com",
   "sources": [
    {
     "url": "https://peakoil.com/production/russia-oil-output-plunges-as-refinery-production-hits-post-soviet-lows-on-ukraine-strikes",
     "domain": "peakoil.com"
    },
    {
     "url": "https://www.algemeiner.com/2026/12/11/irans-energy-public-health-crises-deepen-amid-mounting-us-economic-pressure/",
     "domain": "algemeiner.com"
    }
   ],
   "region": "러시아, 이란",
   "category": "oil_commodity",
   "summary": "우크라이나의 공습으로 러시아 정유 시설의 생산량이 소비에트 연방 붕괴 이후 최저 수준으로 급감했다. 한편, 이란은 미국의 경제 제재 강화로 인해 에너지 및 공중 보건 위기가 심화되고 있다.",
   "impact_industries": [
    "energy"
   ],
   "industry_scores": {
    "semiconductor": 5,
    "automotive": 10,
    "consumer": 10,
    "energy": 90,
    "manufacturing": 20,
    "chemical": 30
   },
   "risk_score": 90,
   "risk_level": "high",
   "prev_score": 90,
   "created_at": "2026-12-12T12:21:38.945691+00:00",
   "insight": {
    "why_it_matters": "러시아의 정유 시설 타격은 국제 유가 상승 압력으로 작용할 수 있으며, 에너지 공급망의 불안정성을 증대시킨다. 이란의 에너지 위기는 해당 국가의 석유 수출 감소로 이어져 국제 에너지 시장에 영향을 미칠 수 있다. 또한, 이란의 경제난은 관련 산업의 생산 및 소비에도 부정적인 영향을 미칠 수 있다.",
    "business_impact": "국제 유가 상승, 에너지 공급망 불안정성 증대, 이란산 원유 공급 감소, 관련 산업의 생산 및 소비 위축.",
    "recommended_actions": [
     "국제 유가 변동 추이 및 에너지 수급 상황 모니터링 강화",
     "대체 에너지원 확보 및 에너지 효율 개선 방안 검토",
     "이란 관련 경제 제재 동향 및 영향 분석"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-006",
   "lat": 17.3753,
   "lng": 78.4744,
   "title": "인도 AI 반도체 시장 진출 및 미국 화학 공장 누출 사고",
   "source": "cambodiantimes.com / wbrz.com",
   "sources": [
    {
     "url": "http://www.cambodiantimes.com/news/279499384/dr-kanishk-agrawal-launches-path-in-ai-as-founder-and-ceo-enters-india-ai-semiconductor-space",
     "domain": "cambodiantimes.com"
    },
    {
     "url": "https://www.wbrz.com/news/9-released-from-hospital-1-still-recovering-from-olin-plant-chemical-leak-in-st-gabriel",
     "domain": "wbrz.com"
    }
   ],
   "region": "인도, 미국",
   "category": "supply_chain",
   "summary": "인도에서 AI 반도체 시장 진출을 위한 움직임이 있으며, 이는 향후 반도체 공급망 재편 가능성을 시사한다. 미국 루이지애나주 세인트 가브리엘의 올린 공장에서 화학 물질 누출 사고가 발생하여 일부 직원이 병원에서 치료를 받았다.",
   "impact_industries": [
    "semiconductor",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 70,
    "automotive": 20,
    "consumer": 10,
    "energy": 10,
    "manufacturing": 30,
    "chemical": 40
   },
   "risk_score": 70,
   "risk_level": "high",
   "prev_score": 70,
   "created_at": "2026-12-12T12:21:38.945691+00:00",
   "insight": {
    "why_it_matters": "인도의 AI 반도체 시장 진출은 글로벌 반도체 공급망의 지각 변동을 가져올 수 있다. 특히 기존의 공급망에 대한 의존도를 낮추려는 움직임은 관련 기업들에게 새로운 기회와 위협 요인이 될 수 있다. 미국 화학 공장의 누출 사고는 해당 지역의 환경 및 안전 문제와 더불어, 화학 물질 공급망의 잠재적 위험을 보여준다.",
    "business_impact": "반도체 공급망 다변화 가능성, 신규 시장 진입 경쟁 심화, 화학 물질 공급망의 잠재적 위험 노출.",
    "recommended_actions": [
     "인도의 AI 반도체 시장 동향 및 관련 기업 분석",
     "기존 반도체 공급망의 안정성 점검 및 다변화 전략 수립",
     "화학 물질 취급 시설의 안전 관리 현황 점검"
    ],
    "confidence": 0.6
   }
  },
  {
   "id": "LIVE-002",
   "lat": 15.3547,
   "lng": 44.2067,
   "title": "예멘 후티 반군의 홍해 및 사우디아라비아 공격과 이에 대한 대응",
   "source": "freemalaysiatoday.com / english.aawsat.com / wrp.org.uk / lasvegassun.com / al-m",
   "sources": [
    {
     "url": "https://www.freemalaysiatoday.com/category/world/2026/12/12/yemen-s-houthis-say-more-than-50-killed-in-prison-strike",
     "domain": "freemalaysiatoday.com"
    },
    {
     "url": "https://english.aawsat.com/gulf/5351779-coalition-air-defenses-destroy-two-houthi-launched-drones-targeting-riyadh-region",
     "domain": "english.aawsat.com"
    },
    {
     "url": "https://wrp.org.uk/features/saudis-bomb-the-three-yemen-ports/",
     "domain": "wrp.org.uk"
    },
    {
     "url": "https://lasvegassun.com/news/2026/dec/11/a-houthi-official-says-an-airstrike-killed-32-pris/",
     "domain": "lasvegassun.com"
    },
    {
     "url": "https://www.al-monitor.com/originals/2026/12/yemens-houthis-threaten-attacks-riyadh-financial-district-jeddah-port",
     "domain": "al-monitor.com"
    },
    {
     "url": "https://gulfnews.com/uae/uae-residents-update-saudi-houthi-escalation-hormuz-concerns-and-dubai-travel-rush-1.500780524",
     "domain": "gulfnews.com"
    }
   ],
   "region": "예멘, 사우디아라비아, 홍해",
   "category": "maritime",
   "summary": "예멘 후티 반군이 사우디아라비아 지역을 겨냥한 드론 공격을 감행했으며, 이에 대한 대응으로 연합군이 후티 반군 시설을 공습했다. 또한, 후티 반군은 홍해를 통한 선박 운항에 위협을 가하고 있으며, 이는 해상 물류에 대한 우려를 증폭시키고 있다. UAE 주민들은 호르무즈 해협의 긴장 고조를 우려하고 있다.",
   "impact_industries": [
    "energy"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 20,
    "consumer": 20,
    "energy": 40,
    "manufacturing": 30,
    "chemical": 20
   },
   "risk_score": 40,
   "risk_level": "medium",
   "prev_score": 40,
   "created_at": "2026-12-12T12:21:38.945691+00:00",
   "insight": {
    "why_it_matters": "홍해는 주요 해상 운송로로서 이곳에서의 분쟁은 국제 해상 물류에 직접적인 영향을 미친다. 특히 에너지 자원 및 원자재 운송에 차질이 발생할 경우, 관련 산업의 생산 및 비용에 상당한 영향을 줄 수 있다. 사우디아라비아 지역에 대한 공격은 중동 지역의 지정학적 불안정성을 심화시킨다.",
    "business_impact": "해상 운송 비용 상승, 운송 지연, 에너지 및 원자재 공급망 불안정성 증대, 지정학적 리스크 프리미엄 상승.",
    "recommended_actions": [
     "홍해 및 주변 해역의 운항 안전 정보 실시간 모니터링",
     "대체 운송 경로 및 수단 확보 방안 검토",
     "중동 지역 지정학적 리스크 관련 정보 업데이트 및 분석 강화"
    ],
    "confidence": 0.7
   }
  },
  {
   "id": "LIVE-004",
   "lat": 60.0,
   "lng": 100.0,
   "title": "러시아 및 이란 관련 제재 위반 혐의 사건",
   "source": "constructionnews.co.uk / nypost.com",
   "sources": [
    {
     "url": "https://www.constructionnews.co.uk/legal/mps-call-in-jcb-boss-over-claims-its-diggers-reached-russia-09-12-2026/",
     "domain": "constructionnews.co.uk"
    },
    {
     "url": "https://nypost.com/2026/12/11/us-news/bel-air-man-sentenced-to-prison-in-2-3m-iran-sanctions-plot/",
     "domain": "nypost.com"
    }
   ],
   "region": "러시아, 이란",
   "category": "sanctions",
   "summary": "영국 의회가 JCB의 굴착기가 러시아에 도달했다는 주장에 대해 조사 중이며, 이는 러시아에 대한 제재 위반 가능성을 시사한다. 또한, 이란 제재 위반 혐의로 미국에서 한 남성이 징역형을 선고받았다.",
   "impact_industries": [
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 30,
    "consumer": 10,
    "energy": 20,
    "manufacturing": 40,
    "chemical": 10
   },
   "risk_score": 40,
   "risk_level": "medium",
   "prev_score": 40,
   "created_at": "2026-12-12T12:21:38.945691+00:00",
   "insight": {
    "why_it_matters": "러시아와 이란에 대한 국제 제재는 해당 국가들과 거래하는 기업들에게 직접적인 영향을 미친다. 제재 위반 시에는 벌금, 거래 제한 등 심각한 법적, 경제적 제재를 받을 수 있다. 특히 건설 장비나 기술 등 제재 대상 품목의 수출입과 관련된 기업은 더욱 주의가 필요하다.",
    "business_impact": "러시아 및 이란과의 거래 제한, 제재 위반 시 법적 처벌 및 벌금 부과, 공급망 차질, 기업 이미지 손상.",
    "recommended_actions": [
     "러시아 및 이란 관련 제재 현황 및 변경 사항 정기적 확인",
     "거래 상대방의 제재 준수 여부 확인 절차 강화",
     "제재 대상 품목 수출입 관련 내부 규정 재점검"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-003",
   "lat": -42.0,
   "lng": 174.0,
   "title": "뉴질랜드 'ManageMyHealth' 사이버 공격 관련 모로코 국적자 체포",
   "source": "scoop.co.nz / newswire.co.nz / rnz.co.nz",
   "sources": [
    {
     "url": "https://www.scoop.co.nz/stories/PO2612/S00061/international-arrest-made-in-managemyheath-cyber-attack.htm",
     "domain": "scoop.co.nz"
    },
    {
     "url": "https://newswire.co.nz/2026/12/managemyhealth-cyber-attack-arrest-morocco-kazu-ransomware/",
     "domain": "newswire.co.nz"
    },
    {
     "url": "https://www.rnz.co.nz/news/crime-and-justice/3179766/moroccan-national-arrested-in-relation-to-managemyhealth-cyber-attack",
     "domain": "rnz.co.nz"
    }
   ],
   "region": "뉴질랜드, 모로코",
   "category": "cyber",
   "summary": "뉴질랜드의 의료 정보 플랫폼인 'ManageMyHealth'에 대한 사이버 공격과 관련하여 모로코 국적자가 체포되었다. 이 사건은 개인 건강 정보 유출 가능성과 함께 국제적인 사이버 범죄 연루 가능성을 시사한다.",
   "impact_industries": [],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 10,
    "consumer": 30,
    "energy": 5,
    "manufacturing": 10,
    "chemical": 5
   },
   "risk_score": 30,
   "risk_level": "low",
   "prev_score": 30,
   "created_at": "2026-12-12T12:21:38.945691+00:00",
   "insight": {
    "why_it_matters": "의료 정보 시스템에 대한 사이버 공격은 민감한 개인 정보 유출로 이어질 수 있으며, 이는 기업의 평판 및 법적 책임 문제로 비화될 수 있다. 또한, 이러한 공격은 의료 서비스 제공의 연속성을 위협하며, 환자들의 신뢰도 하락을 초래할 수 있다. 국제적인 공조 수사를 통해 사이버 범죄 조직의 활동이 드러날 경우, 관련 보안 위협에 대한 경각심을 높일 수 있다.",
    "business_impact": "개인 정보 유출로 인한 법적 소송 및 벌금, 기업 이미지 실추, 고객 신뢰도 하락, 사이버 보안 강화 투자 필요성 증대.",
    "recommended_actions": [
     "의료 정보 시스템 보안 강화 방안 재점검",
     "개인 정보 보호 규정 준수 여부 감사",
     "사이버 공격 발생 시 비상 대응 계획 업데이트"
    ],
    "confidence": 0.7
   }
  },
  {
   "id": "LIVE-007",
   "lat": 39.0724,
   "lng": -76.7902,
   "title": "미국 메릴랜드 실업 보험 포털 및 뉴질랜드 의료 정보 시스템 사이버 공격",
   "source": "wcti12.com / scoop.co.nz / newswire.co.nz / rnz.co.nz",
   "sources": [
    {
     "url": "https://wcti12.com/news/nation-world/gov-moore-cyber-incident-affecting-marylands-unemployment-portal",
     "domain": "wcti12.com"
    },
    {
     "url": "https://www.scoop.co.nz/stories/PO2612/S00061/international-arrest-made-in-managemyheath-cyber-attack.htm",
     "domain": "scoop.co.nz"
    },
    {
     "url": "https://newswire.co.nz/2026/12/managemyhealth-cyber-attack-arrest-morocco-kazu-ransomware/",
     "domain": "newswire.co.nz"
    },
    {
     "url": "https://www.rnz.co.nz/news/crime-and-justice/3179766/moroccan-national-arrested-in-relation-to-managemyhealth-cyber-attack",
     "domain": "rnz.co.nz"
    }
   ],
   "region": "미국, 뉴질랜드",
   "category": "cyber",
   "summary": "미국 메릴랜드주의 실업 보험 포털이 사이버 공격을 받아 서비스가 중단되었다. 또한, 뉴질랜드의 의료 정보 플랫폼 'ManageMyHealth'가 사이버 공격을 받았으며, 이와 관련하여 모로코 국적자가 체포되었다.",
   "impact_industries": [],
   "industry_scores": {
    "semiconductor": 5,
    "automotive": 10,
    "consumer": 20,
    "energy": 5,
    "manufacturing": 10,
    "chemical": 5
   },
   "risk_score": 20,
   "risk_level": "low",
   "prev_score": 20,
   "created_at": "2026-12-12T12:21:38.945691+00:00",
   "insight": {
    "why_it_matters": "정부 및 공공 서비스 시스템에 대한 사이버 공격은 사회적 혼란을 야기하고, 개인 정보 유출의 위험을 높인다. 특히 실업 보험 포털의 경우, 경제적 지원을 받는 시민들에게 직접적인 피해를 줄 수 있다. 의료 정보 시스템의 경우, 민감한 개인 건강 정보 유출로 이어질 수 있어 심각한 문제가 될 수 있다.",
    "business_impact": "공공 서비스 마비, 개인 정보 유출 위험 증가, 정부 및 기관 신뢰도 하락, 사이버 보안 강화 필요성 증대.",
    "recommended_actions": [
     "정부 및 공공 서비스 시스템의 사이버 보안 강화 동향 주시",
     "내부 시스템의 보안 취약점 점검 및 강화",
     "개인 정보 보호 규정 준수 여부 감사"
    ],
    "confidence": 0.7
   }
  },
  {
   "id": "LIVE-008",
   "lat": 39.9523,
   "lng": -75.1638,
   "title": "미국 내 마약 거래 및 암호화폐 관련 사건",
   "source": "komonews.com / nwaonline.com / kpq.com",
   "sources": [
    {
     "url": "https://komonews.com/news/local/bellevue-fentanyl-dark-web-dealer-sentenced-archetyp-market-mailing-drugs-across-us-philadelphia-cryptocurrency",
     "domain": "komonews.com"
    },
    {
     "url": "https://www.nwaonline.com/news/2026/dec/11/alvarez-held-on-1-million-bond-in-fatal/",
     "domain": "nwaonline.com"
    },
    {
     "url": "https://kpq.com/ixp/1137/p/honeyhour-market-cashmere-deal/",
     "domain": "kpq.com"
    }
   ],
   "region": "미국",
   "category": "fx_macro",
   "summary": "미국 필라델피아에서 다크웹을 통한 마약 거래와 관련된 인물이 체포되었으며, 암호화폐가 이용된 것으로 추정된다. 또한, 다른 사건에서는 1백만 달러의 보석금이 책정된 사건이 발생했다. 미국 내 캐시미어 거래 관련 소식도 있다.",
   "impact_industries": [],
   "industry_scores": {
    "semiconductor": 5,
    "automotive": 5,
    "consumer": 10,
    "energy": 5,
    "manufacturing": 5,
    "chemical": 5
   },
   "risk_score": 10,
   "risk_level": "low",
   "prev_score": 10,
   "created_at": "2026-12-12T12:21:38.945691+00:00",
   "insight": {
    "why_it_matters": "암호화폐를 이용한 불법 거래는 금융 시스템의 안정성을 위협하고, 자금 세탁 등 범죄 활동에 악용될 수 있다. 이러한 사건들은 암호화폐 규제 강화 논의를 촉발할 수 있으며, 이는 관련 시장 및 기업에 영향을 미칠 수 있다. 또한, 미국 내 소비 심리 및 거래 동향은 거시 경제 지표에 영향을 미친다.",
    "business_impact": "암호화폐 규제 강화 가능성, 금융 시장 변동성 증대, 불법 자금 흐름 추적의 어려움, 소비 심리 위축 가능성.",
    "recommended_actions": [
     "암호화폐 관련 규제 동향 및 시장 변화 모니터링",
     "자금 세탁 방지(AML) 및 고객 확인(KYC) 절차 강화",
     "미국 내 소비 동향 및 거시 경제 지표 분석"
    ],
    "confidence": 0.5
   }
  }
 ]
};
