// 자동 생성 파일 (scripts/update_live.py) — 직접 수정하지 마세요
window.LIVE_DATA = {
 "generatedAt": "2026-12-26T03:06:44.547556+00:00",
 "window": {
  "hours": 24,
  "files": 96,
  "until": "2026-12-26T03:15:00+00:00"
 },
 "source": "GDELT 2.0 Events (15분 단위 공개 파일)",
 "model": "gemini-2.5-flash",
 "stats": {
  "matched_events": 197,
  "by_category": {
   "maritime": 93,
   "cyber": 19,
   "sanctions": 42,
   "oil_commodity": 14,
   "supply_chain": 21,
   "fx_macro": 8
  },
  "top_places": [
   "Yemen",
   "Iran",
   "United States",
   "China",
   "India",
   "Israel",
   "Saudi Arabia",
   "Australia"
  ],
  "candidates": 30
 },
 "events": [
  {
   "id": "LIVE-001",
   "lat": 32.0,
   "lng": 53.0,
   "title": "호르무즈 해협 인근 유조선 공격 및 기뢰 폭발 발생",
   "source": "aol.co.uk / iraqsun.com / thenationalnews.com / newdelhitimes.com",
   "sources": [
    {
     "url": "https://www.aol.co.uk/articles/horror-iran-launches-strikes-tanker-155900000.html",
     "domain": "aol.co.uk"
    },
    {
     "url": "http://www.iraqsun.com/news/279524722/two-more-tankers-catch-fire-after-hitting-naval-mines-near-strait-of-hormuz-irgc",
     "domain": "iraqsun.com"
    },
    {
     "url": "https://www.thenationalnews.com/business/energy/2026/12/25/oil-settles-flat-for-the-week-even-as-iran-escalates-ship-attacks/",
     "domain": "thenationalnews.com"
    },
    {
     "url": "https://www.newdelhitimes.com/iran-says-mines-hit-four-more-tankers-strait-of-hormuz/",
     "domain": "newdelhitimes.com"
    }
   ],
   "region": "이란",
   "category": "maritime",
   "summary": "호르무즈 해협 인근에서 유조선 공격과 기뢰 폭발로 인한 선박 화재가 발생하며 중동 해상 물류 및 에너지 공급망 리스크가 고조되고 있음.",
   "impact_industries": [
    "semiconductor",
    "automotive",
    "consumer",
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 40,
    "automotive": 50,
    "consumer": 60,
    "energy": 90,
    "manufacturing": 80,
    "chemical": 85
   },
   "risk_score": 90,
   "risk_level": "high",
   "prev_score": 90,
   "created_at": "2026-12-26T03:06:44.547556+00:00",
   "insight": {
    "why_it_matters": "호르무즈 해협은 글로벌 원유 및 석유화학 원료 수송의 핵심 요충지로, 해당 지역의 선박 피습과 기뢰 폭발은 에너지 가격 변동성을 확대하고 해상 운송 차질을 초래합니다.",
    "business_impact": "원유 및 나프타 등 기초유분 수입 비용 증가로 이어져 국내 에너지 및 석유화학 산업의 원가 부담이 커지고, 물류비 상승으로 제조·소비재 전반의 수익성이 악화될 수 있습니다.",
    "recommended_actions": [
     "중동 노선 해상 운송편의 실시간 운항 상황 및 보안 등급 모니터링",
     "에너지 및 화학 원부자재 재고 수준 점검 및 대체 공급선 검토",
     "해상 운임 및 보험료 변동 추이에 따른 물류비 예산 재산정"
    ],
    "confidence": 0.85
   }
  },
  {
   "id": "LIVE-002",
   "lat": 52.5,
   "lng": 5.75,
   "title": "미국의 대중국 AI 반도체 및 장비 수출 규제 법안 추진과 중국의 보복 경고",
   "source": "tomshardware.com / legalinsurrection.com / channelnewsasia.com",
   "sources": [
    {
     "url": "https://www.tomshardware.com/tech-industry/policy/trump-to-sign-sweeping-ai-chip-and-tool-export-bill-despite-economic-warnings-calls-it-unnecessary-as-china-threatens-resolute-countermeasures",
     "domain": "tomshardware.com"
    },
    {
     "url": "https://legalinsurrection.com/2026/12/china-threatens-resolute-countermeasures-over-u-s-ai-chip-export-restrictions/",
     "domain": "legalinsurrection.com"
    },
    {
     "url": "https://www.channelnewsasia.com/watch/us-china-tensions-beijing-warns-retaliation-if-trump-passes-bill-restrict-chips-china-6737016",
     "domain": "channelnewsasia.com"
    }
   ],
   "region": "중국",
   "category": "supply_chain",
   "summary": "미국이 AI 반도체 및 관련 장비 수출을 제한하는 포괄적 법안 추진을 예고하자, 중국이 이에 대한 단호한 보복 조치를 경고하며 기술 공급망 불확실성이 커지고 있음.",
   "impact_industries": [
    "semiconductor",
    "automotive",
    "consumer",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 90,
    "automotive": 70,
    "consumer": 50,
    "energy": 30,
    "manufacturing": 75,
    "chemical": 40
   },
   "risk_score": 90,
   "risk_level": "high",
   "prev_score": 90,
   "created_at": "2026-12-26T03:06:44.547556+00:00",
   "insight": {
    "why_it_matters": "미·중 간 반도체 및 첨단 기술 패권 경쟁이 심화되면서 글로벌 부품 수급과 장비 조달에 직접적인 차질이 발생할 수 있습니다.",
    "business_impact": "반도체 수급 불안정은 전방 산업인 자동차 및 제조 기업의 생산 차질로 이어질 수 있으며, 중국의 보복 조치 구체화 시 현지 진출 기업의 운영 리스크가 증대됩니다.",
    "recommended_actions": [
     "미국의 대중국 반도체 수출 통제 법안의 세부 내용 및 통과 동향 파악",
     "중국산 범용 부품 및 핵심 소재에 대한 의존도 분석 및 다변화 방안 수립",
     "첨단 반도체 및 관련 장비 조달 계획 점검"
    ],
    "confidence": 0.85
   }
  },
  {
   "id": "LIVE-003",
   "lat": 49.9808,
   "lng": 36.2527,
   "title": "우크라이나 발전소 공습 발생",
   "source": "express.co.uk",
   "sources": [
    {
     "url": "https://www.express.co.uk/news/world/2277091/russia-attacks-ukraine-power-plants-kharkiv-kyiv-amid-trump-energy-ceasefire",
     "domain": "express.co.uk"
    }
   ],
   "region": "우크라이나",
   "category": "oil_commodity",
   "summary": "우크라이나 내 주요 발전소와 에너지 시설이 공격을 받으면서 전력 공급 인프라가 타격을 입음.",
   "impact_industries": [
    "automotive",
    "consumer",
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 30,
    "automotive": 40,
    "consumer": 45,
    "energy": 75,
    "manufacturing": 65,
    "chemical": 60
   },
   "risk_score": 75,
   "risk_level": "high",
   "prev_score": 75,
   "created_at": "2026-12-26T03:06:44.547556+00:00",
   "insight": {
    "why_it_matters": "동유럽 지역의 에너지 인프라 파괴는 지역 내 에너지 수급 불안을 야기하고 글로벌 에너지 및 원자재 시장 심리에 간접적인 영향을 미칩니다.",
    "business_impact": "유럽 현지 공장을 운영하는 제조 및 화학 기업의 경우 전력 공급 불안정에 따른 가동 차질 가능성을 점검해야 합니다.",
    "recommended_actions": [
     "유럽 지역 법인 및 협력업체의 에너지 공급망 안정성 확인",
     "에너지 가격 변동에 따른 원가 영향 분석"
    ],
    "confidence": 0.75
   }
  },
  {
   "id": "LIVE-004",
   "lat": 15.3547,
   "lng": 44.2067,
   "title": "예멘 연료 항구 공습으로 인명 피해 발생",
   "source": "aljazeera.com",
   "sources": [
    {
     "url": "https://www.aljazeera.com/news/2026/12/25/air-attack-kills-two-at-yemen-fuel-port",
     "domain": "aljazeera.com"
    }
   ],
   "region": "예멘",
   "category": "maritime",
   "summary": "예멘의 주요 연료 항구가 공격을 받아 인명 피해가 발생하며 홍해 인근 해상 및 항만 물류의 위험성이 지속되고 있음.",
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
    "energy": 70,
    "manufacturing": 60,
    "chemical": 65
   },
   "risk_score": 70,
   "risk_level": "high",
   "prev_score": 70,
   "created_at": "2026-12-26T03:06:44.547556+00:00",
   "insight": {
    "why_it_matters": "홍해 및 아덴만 인근 항만 시설의 불안정성은 아시아와 유럽을 잇는 해상 물류 대동맥의 정상 가동을 방해합니다.",
    "business_impact": "선박 우회 운항 강제로 인한 운송 기간 연장 및 물류비 상승 압력이 지속됩니다.",
    "recommended_actions": [
     "홍해 경유 노선의 우회 항로 유지 여부 및 스케줄 확인",
     "해상 운송 지연을 반영한 안전 재고 확보"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-006",
   "lat": -42.0,
   "lng": 174.0,
   "title": "글로벌 사이버 보안 위협 고조 및 주요 기관 랜섬웨어 공격 발생",
   "source": "odt.co.nz / tag911.ae / digit.in",
   "sources": [
    {
     "url": "https://www.odt.co.nz/news/dunedin/allied-media-cyber-attack-holds-lessons-for-likely-ai-led-digital-hacker-pandemic-igghb9bo",
     "domain": "odt.co.nz"
    },
    {
     "url": "https://www.tag911.ae/news/local-news/cyber-security-council-urges-heightened-alert-over-potential-cyberattacks/",
     "domain": "tag911.ae"
    },
    {
     "url": "https://www.digit.in/news/general/rajasthan-govt-takes-down-over-100-websites-after-suspected-ransomware-attack-all-you-need-to-know.html",
     "domain": "digit.in"
    }
   ],
   "region": "인도",
   "category": "cyber",
   "summary": "인도 지역 내 대규모 웹사이트가 랜섬웨어 공격으로 다운되는 등 글로벌 각국에서 사이버 보안 경계령이 내려짐.",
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
    "automotive": 60,
    "consumer": 50,
    "energy": 65,
    "manufacturing": 70,
    "chemical": 55
   },
   "risk_score": 70,
   "risk_level": "high",
   "prev_score": 70,
   "created_at": "2026-12-26T03:06:44.547556+00:00",
   "insight": {
    "why_it_matters": "랜섬웨어 및 사이버 공격의 빈발은 기업의 IT 인프라와 공급망 데이터 관리 시스템에 직접적인 위협이 됩니다.",
    "business_impact": "생산 관리 시스템(MES)이나 공급망 관리(SCM) 시스템이 사이버 공격을 받을 경우 조업 중단 및 기밀 유출로 인한 막대한 영업 손실이 발생할 수 있습니다.",
    "recommended_actions": [
     "전사 IT 및 OT(운영 기술) 보안 시스템 패치 상태 점검",
     "핵심 공급망 데이터 및 백업 시스템의 오프라인 격리 상태 확인",
     "임직원 대상 피싱 및 랜섬웨어 감염 예방 교육 실시"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-005",
   "lat": 49.0,
   "lng": 32.0,
   "title": "러시아, 일본인 대상 무기한 입국 금지 조치 실시",
   "source": "japantoday.com",
   "sources": [
    {
     "url": "https://japantoday.com/category/politics/corrected-update1-russia-bars-15-japanese-from-entry-indefinitely-over-japan-sanctions",
     "domain": "japantoday.com"
    }
   ],
   "region": "러시아",
   "category": "sanctions",
   "summary": "러시아가 일본의 대러시아 제재에 대한 대응으로 일본인들에 대한 무기한 입국 금지 조치를 단행함.",
   "impact_industries": [
    "energy"
   ],
   "industry_scores": {
    "semiconductor": 20,
    "automotive": 30,
    "consumer": 20,
    "energy": 40,
    "manufacturing": 35,
    "chemical": 30
   },
   "risk_score": 40,
   "risk_level": "medium",
   "prev_score": 40,
   "created_at": "2026-12-26T03:06:44.547556+00:00",
   "insight": {
    "why_it_matters": "러시아와 일본 간의 외교적 제재 및 맞대응 조치는 양국 간 비즈니스 환경과 인력 이동에 제약을 가합니다.",
    "business_impact": "러시아 및 인접 지역에서 사업을 영위하거나 일본 파트너와 협력하는 기업의 인력 파견 및 관리 측면에서 간접적인 행정적 불편이 발생할 수 있습니다.",
    "recommended_actions": [
     "러시아-일본 간 제재 확산에 따른 인력 이동 및 출장 계획 점검",
     "현지 법인의 규제 준수 여부 재확인"
    ],
    "confidence": 0.7
   }
  }
 ]
};
