// 자동 생성 파일 (scripts/update_live.py) — 직접 수정하지 마세요
window.LIVE_DATA = {
 "generatedAt": "2026-12-13T10:03:03.884715+00:00",
 "window": {
  "hours": 24,
  "files": 96,
  "until": "2026-12-13T10:00:00+00:00"
 },
 "source": "GDELT 2.0 Events (15분 단위 공개 파일)",
 "model": "gemini-2.5-flash-lite",
 "stats": {
  "matched_events": 291,
  "by_category": {
   "oil_commodity": 18,
   "maritime": 114,
   "cyber": 33,
   "supply_chain": 88,
   "sanctions": 31,
   "fx_macro": 7
  },
  "top_places": [
   "Yemen",
   "United States",
   "Saudi Arabia",
   "Serbia",
   "China",
   "Israel",
   "Iran",
   "United Kingdom"
  ],
  "candidates": 30
 },
 "events": [
  {
   "id": "LIVE-002",
   "lat": 26.1799,
   "lng": 56.2477,
   "title": "호르무즈 해협 유조선 피격 및 폭발 사고",
   "source": "moneycontrol.com / siasat.com / dawn.com / gulfnews.com",
   "sources": [
    {
     "url": "https://www.moneycontrol.com/news/india/two-strikes-21-days-apart-oil-tanker-carrying-19-indians-hit-again-in-strait-of-hormuz-all-safe-14102605.html",
     "domain": "moneycontrol.com"
    },
    {
     "url": "https://www.siasat.com/tanker-carrying-19-indians-targeted-in-strait-of-hormuz-3599633/",
     "domain": "siasat.com"
    },
    {
     "url": "https://www.dawn.com/news/2050884/supertanker-with-2m-barrel-oil-explodes-in-hormuz",
     "domain": "dawn.com"
    },
    {
     "url": "https://gulfnews.com/uae/uae-residents-update-houthi-missiles-at-riyadh-tanker-hit-near-hormuz-and-eu-gcc-talks-1.500781503",
     "domain": "gulfnews.com"
    }
   ],
   "region": "호르무즈 해협",
   "category": "maritime",
   "summary": "호르무즈 해협 인근에서 유조선이 두 차례 공격받았으며, 한 건에서는 2백만 배럴의 원유를 실은 슈퍼탱커가 폭발했습니다. 피격된 유조선에는 인도 국적 선원들이 탑승하고 있었으나 모두 안전한 것으로 알려졌습니다.",
   "impact_industries": [
    "energy"
   ],
   "industry_scores": {
    "semiconductor": 5,
    "automotive": 10,
    "consumer": 15,
    "energy": 90,
    "manufacturing": 20,
    "chemical": 10
   },
   "risk_score": 90,
   "risk_level": "high",
   "prev_score": 90,
   "created_at": "2026-12-13T10:03:03.884715+00:00",
   "insight": {
    "why_it_matters": "호르무즈 해협은 전 세계 원유 수송의 주요 경로이므로, 이 지역에서의 사건은 국제 유가 및 에너지 공급망에 즉각적인 영향을 미칩니다.",
    "business_impact": "국제 유가 상승 및 에너지 공급 불안정으로 이어질 수 있으며, 해상 운송 비용 증가 및 보험료 인상 가능성이 있습니다.",
    "recommended_actions": [
     "국제 유가 및 에너지 시장 동향 주시",
     "해상 운송 경로 및 비용 변동성 모니터링",
     "비상 시 에너지 비축분 활용 계획 검토"
    ],
    "confidence": 0.9
   }
  },
  {
   "id": "LIVE-001",
   "lat": 47.5,
   "lng": 19.0833,
   "title": "세르비아 폭발물 공장 폭발 사고",
   "source": "wach.com / yourlocalguardian.co.uk / pajhwok.com / newstalkzb.co.nz",
   "sources": [
    {
     "url": "https://wach.com/news/nation-world/huge-blast-levels-serbian-explosives-factory-killing-at-least-11-and-injuring-over-1770",
     "domain": "wach.com"
    },
    {
     "url": "https://www.yourlocalguardian.co.uk/news/national/26813433.deadly-blasts-level-serbian-explosives-factory/",
     "domain": "yourlocalguardian.co.uk"
    },
    {
     "url": "https://pajhwok.com/2026/12/13/11-killed-over-1700-injured-in-serbia-explosives-plant-blasts/",
     "domain": "pajhwok.com"
    },
    {
     "url": "https://www.newstalkzb.co.nz/news/world/serbia-declares-three-days-of-mourning-after-11-killed-in-prva-iskra-factory-explosions/",
     "domain": "newstalkzb.co.nz"
    }
   ],
   "region": "세르비아",
   "category": "supply_chain",
   "summary": "세르비아의 한 폭발물 공장에서 대규모 폭발이 발생하여 최소 11명이 사망하고 1700명 이상이 부상당했습니다. 이 사고로 공장이 완전히 파괴되었습니다.",
   "impact_industries": [
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 20,
    "consumer": 15,
    "energy": 5,
    "manufacturing": 70,
    "chemical": 80
   },
   "risk_score": 80,
   "risk_level": "high",
   "prev_score": 90,
   "created_at": "2026-12-13T10:03:03.884715+00:00",
   "insight": {
    "why_it_matters": "폭발물 제조 시설의 파괴는 관련 산업의 생산 능력에 직접적인 영향을 미치며, 원자재 공급망에도 차질을 줄 수 있습니다.",
    "business_impact": "폭발물 및 관련 화학 물질 공급에 차질이 발생할 수 있으며, 해당 지역의 산업 생산성에도 부정적인 영향을 미칠 수 있습니다.",
    "recommended_actions": [
     "폭발물 및 관련 화학 물질 공급망 현황 점검",
     "대체 공급처 확보 방안 검토",
     "세르비아 지역 내 원자재 수급 상황 모니터링"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-003",
   "lat": 15.3547,
   "lng": 44.2067,
   "title": "예멘 후티 반군의 사우디아라비아 및 예멘 해안 지역 공격",
   "source": "siasat.com / dailytimes.com.pk / eurasiareview.com / middleeasteye.net / english",
   "sources": [
    {
     "url": "https://www.siasat.com/houthi-drone-targeting-riyadh-intercepted-by-saudi-air-defences-3599877/",
     "domain": "siasat.com"
    },
    {
     "url": "https://dailytimes.com.pk/1595264/four-killed-in-houthi-attack-on-aden-coast-guard-headquarters/",
     "domain": "dailytimes.com.pk"
    },
    {
     "url": "https://www.eurasiareview.com/13122026-yemens-army-says-houthis-attack-coast-guard-headquarters-in-aden-with-3-drones/",
     "domain": "eurasiareview.com"
    },
    {
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/yemens-houthis-claim-attacks-jeddah-port-and-saudi-oil-pipeline",
     "domain": "middleeasteye.net"
    },
    {
     "url": "https://english.globalarabnetwork.com/2026/12/12/violent-explosions-rock-aden-following-houthi-strike/",
     "domain": "english.globalarabnetwork.com"
    }
   ],
   "region": "예멘, 사우디아라비아",
   "category": "maritime",
   "summary": "예멘의 후티 반군이 사우디아라비아의 리야드와 제다항, 그리고 예멘 아덴의 해안 경비대 본부를 드론과 미사일로 공격했습니다. 이 공격으로 아덴에서는 격렬한 폭발이 발생했습니다.",
   "impact_industries": [
    "energy"
   ],
   "industry_scores": {
    "semiconductor": 5,
    "automotive": 10,
    "consumer": 10,
    "energy": 60,
    "manufacturing": 15,
    "chemical": 5
   },
   "risk_score": 60,
   "risk_level": "medium",
   "prev_score": 60,
   "created_at": "2026-12-13T10:03:03.884715+00:00",
   "insight": {
    "why_it_matters": "사우디아라비아의 주요 항구와 석유 시설에 대한 공격은 중동 지역의 지정학적 긴장을 고조시키고 에너지 공급에 영향을 줄 수 있습니다.",
    "business_impact": "중동 지역의 지정학적 리스크 증가로 인한 원유 가격 변동성 확대 및 공급망 불안정 가능성이 있습니다.",
    "recommended_actions": [
     "중동 지역 지정학적 리스크 및 유가 변동성 모니터링",
     "사우디아라비아 및 주변국 관련 공급망 리스크 평가",
     "해상 운송 경로 안전성 재확인"
    ],
    "confidence": 0.85
   }
  },
  {
   "id": "LIVE-008",
   "lat": 17.3753,
   "lng": 78.4744,
   "title": "인도 AI 반도체 시장 진출",
   "source": "cambodiantimes.com",
   "sources": [
    {
     "url": "http://www.cambodiantimes.com/news/279499384/dr-kanishk-agrawal-launches-path-in-ai-as-founder-and-ceo-enters-india-ai-semiconductor-space",
     "domain": "cambodiantimes.com"
    }
   ],
   "region": "인도",
   "category": "supply_chain",
   "summary": "닥터 카니쉬크 아그라왈이 AI 반도체 분야에 창업가이자 CEO로 진출하며 인도 AI 반도체 시장에 새로운 바람을 예고했습니다.",
   "impact_industries": [
    "semiconductor"
   ],
   "industry_scores": {
    "semiconductor": 60,
    "automotive": 20,
    "consumer": 10,
    "energy": 0,
    "manufacturing": 10,
    "chemical": 0
   },
   "risk_score": 60,
   "risk_level": "medium",
   "prev_score": 60,
   "created_at": "2026-12-13T10:03:03.884715+00:00",
   "insight": {
    "why_it_matters": "인도의 AI 반도체 시장 진출은 글로벌 반도체 공급망의 다변화 가능성을 시사하며, 향후 기술 개발 및 시장 경쟁 구도에 영향을 미칠 수 있습니다.",
    "business_impact": "새로운 반도체 기술 및 솔루션의 등장으로 경쟁 환경 변화 가능성이 있으며, 장기적으로 공급망 안정화에 기여할 수 있습니다.",
    "recommended_actions": [
     "인도 AI 반도체 시장 동향 및 기술 개발 현황 파악",
     "잠재적 파트너십 또는 공급망 협력 기회 모색",
     "글로벌 반도체 시장 경쟁 구도 변화 주시"
    ],
    "confidence": 0.6
   }
  },
  {
   "id": "LIVE-004",
   "lat": -34.2333,
   "lng": 140.567,
   "title": "호주 및 영국 등에서의 사이버 공격 심화",
   "source": "macleayargus.com.au / dailymail.com / stawelltimes.com.au / timesofmalta.com",
   "sources": [
    {
     "url": "https://www.macleayargus.com.au/story/9407950/fears-cyberattacks-here-to-stay-as-hacks-deepen/",
     "domain": "macleayargus.com.au"
    },
    {
     "url": "https://www.dailymail.com/news/article-16365383/microsoft-brad-smith-australia-cyber-nightmare-albanese-g20.html",
     "domain": "dailymail.com"
    },
    {
     "url": "https://www.stawelltimes.com.au/fears-cyberattacks-here-to-stay-as-hacks-deepen-2026-12-13",
     "domain": "stawelltimes.com.au"
    },
    {
     "url": "https://timesofmalta.com/article/uk-nuclear-agency-says-cyber-security-incident-contained.1138508",
     "domain": "timesofmalta.com"
    }
   ],
   "region": "호주, 영국",
   "category": "cyber",
   "summary": "호주에서는 사이버 공격이 심화되고 있으며, 마이크로소프트의 고위 임원이 이에 대한 우려를 표했습니다. 영국 원자력 기관 또한 사이버 보안 사고를 겪었으나 통제된 것으로 알려졌습니다.",
   "impact_industries": [
    "semiconductor",
    "consumer",
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 40,
    "automotive": 30,
    "consumer": 50,
    "energy": 20,
    "manufacturing": 40,
    "chemical": 30
   },
   "risk_score": 50,
   "risk_level": "medium",
   "prev_score": 50,
   "created_at": "2026-12-13T10:03:03.884715+00:00",
   "insight": {
    "why_it_matters": "주요 국가의 인프라 및 기업을 대상으로 한 사이버 공격 증가는 데이터 유출, 운영 중단, 지적 재산권 침해 등 심각한 비즈니스 영향을 초래할 수 있습니다.",
    "business_impact": "데이터 유출, 시스템 마비, 생산 중단, 고객 신뢰도 하락 등의 위험이 있으며, 복구 및 보안 강화에 상당한 비용이 소요될 수 있습니다.",
    "recommended_actions": [
     "기업 내부 사이버 보안 시스템 점검 및 강화",
     "최신 사이버 위협 동향 및 취약점 정보 업데이트",
     "데이터 백업 및 복구 계획 재확인"
    ],
    "confidence": 0.75
   }
  },
  {
   "id": "LIVE-006",
   "lat": 31.5497,
   "lng": 74.3436,
   "title": "파키스탄 밀 무역 규제 완화 및 이란 에너지 부족 관련 갈등",
   "source": "tribune.com.pk / peakoil.com",
   "sources": [
    {
     "url": "https://tribune.com.pk/story/2645300/lhc-strikes-down-curbs-on-inter-provincial-wheat-trade",
     "domain": "tribune.com.pk"
    },
    {
     "url": "https://peakoil.com/publicpolicy/tehran-hits-back-after-us-taunts-iran-over-energy-shortages-and-blackouts",
     "domain": "peakoil.com"
    }
   ],
   "region": "파키스탄, 이란",
   "category": "oil_commodity",
   "summary": "파키스탄에서는 주 간 밀 무역에 대한 규제가 완화되었습니다. 이란은 에너지 부족 및 정전에 대한 미국의 비난에 반박하며 대응하고 있습니다.",
   "impact_industries": [
    "energy"
   ],
   "industry_scores": {
    "semiconductor": 5,
    "automotive": 5,
    "consumer": 20,
    "energy": 50,
    "manufacturing": 10,
    "chemical": 10
   },
   "risk_score": 50,
   "risk_level": "medium",
   "prev_score": 50,
   "created_at": "2026-12-13T10:03:03.884715+00:00",
   "insight": {
    "why_it_matters": "식량 및 에너지 공급 관련 규제 완화 또는 갈등은 해당 상품의 가격 및 가용성에 영향을 미치며, 관련 산업의 비용 구조에 변화를 줄 수 있습니다.",
    "business_impact": "곡물 및 에너지 가격 변동성 증가, 공급망 불안정 가능성이 있으며, 관련 기업의 원가 부담이 가중될 수 있습니다.",
    "recommended_actions": [
     "곡물 및 에너지 시장 가격 및 수급 동향 모니터링",
     "이란 및 파키스탄 관련 원자재 공급망 리스크 평가",
     "에너지 효율성 증대 및 대체 에너지원 확보 방안 검토"
    ],
    "confidence": 0.65
   }
  },
  {
   "id": "LIVE-007",
   "lat": 3.16667,
   "lng": 101.7,
   "title": "말레이시아 쿠알라룸푸르 육류 가공 공장 폐쇄",
   "source": "thestar.com.my",
   "sources": [
    {
     "url": "https://www.thestar.com.my/news/nation/2026/12/13/environment-dept-shuts-down-chicken-processing-plant-in-kl",
     "domain": "thestar.com.my"
    }
   ],
   "region": "쿠알라룸푸르, 말레이시아",
   "category": "supply_chain",
   "summary": "말레이시아 환경부가 쿠알라룸푸르에서 육류 가공 공장을 폐쇄했습니다.",
   "impact_industries": [
    "consumer"
   ],
   "industry_scores": {
    "semiconductor": 0,
    "automotive": 0,
    "consumer": 40,
    "energy": 0,
    "manufacturing": 30,
    "chemical": 10
   },
   "risk_score": 40,
   "risk_level": "medium",
   "prev_score": 40,
   "created_at": "2026-12-13T10:03:03.884715+00:00",
   "insight": {
    "why_it_matters": "식품 가공 공장의 폐쇄는 해당 제품의 공급망에 직접적인 영향을 미치며, 소비자 물가 및 가용성에 영향을 줄 수 있습니다.",
    "business_impact": "육류 제품 공급 차질 및 가격 상승 가능성이 있으며, 관련 유통 및 소매업체에도 영향을 미칠 수 있습니다.",
    "recommended_actions": [
     "말레이시아 육류 공급망 현황 점검",
     "대체 육류 공급처 확보 방안 검토",
     "소비재 가격 변동성 모니터링"
    ],
    "confidence": 0.7
   }
  },
  {
   "id": "LIVE-005",
   "lat": 7.0,
   "lng": 81.0,
   "title": "스리랑카 항공사 세금 미납 및 영국-아르헨티나 제재 갈등",
   "source": "sundaytimes.lk / en.mercopress.com",
   "sources": [
    {
     "url": "https://www.sundaytimes.lk/261213/business-times/airlines-face-litigation-in-unpaid-sri-lankan-airport-taxes-666439.html",
     "domain": "sundaytimes.lk"
    },
    {
     "url": "https://en.mercopress.com/2026/12/13/uk-draws-up-retaliation-plans-against-argentina-over-falklands-oil-sanctions",
     "domain": "en.mercopress.com"
    }
   ],
   "region": "스리랑카, 영국, 아르헨티나",
   "category": "sanctions",
   "summary": "스리랑카 공항 당국이 항공사들의 미납된 세금 문제로 소송을 제기했습니다. 한편, 영국은 포클랜드 석유 제재와 관련하여 아르헨티나에 대한 보복 계획을 세우고 있습니다.",
   "impact_industries": [],
   "industry_scores": {
    "semiconductor": 5,
    "automotive": 10,
    "consumer": 10,
    "energy": 20,
    "manufacturing": 15,
    "chemical": 5
   },
   "risk_score": 20,
   "risk_level": "low",
   "prev_score": 20,
   "created_at": "2026-12-13T10:03:03.884715+00:00",
   "insight": {
    "why_it_matters": "국가 간의 제재 및 무역 분쟁은 해당 국가와의 교역에 영향을 미치며, 관련 산업의 공급망 및 시장 접근성에 불확실성을 야기합니다.",
    "business_impact": "무역 제한, 통관 지연, 투자 위축 등의 영향을 받을 수 있으며, 관련 기업의 수익성에 부정적인 영향을 미칠 수 있습니다.",
    "recommended_actions": [
     "영국, 아르헨티나, 스리랑카 관련 무역 규제 및 제재 동향 모니터링",
     "해당 국가와의 거래 및 투자 리스크 재평가",
     "대체 시장 또는 공급처 확보 방안 검토"
    ],
    "confidence": 0.7
   }
  }
 ]
};
