// 자동 생성 파일 (scripts/update_live.py) — 직접 수정하지 마세요
window.LIVE_DATA = {
 "generatedAt": "2026-12-28T02:54:35.967213+00:00",
 "window": {
  "hours": 24,
  "files": 96,
  "until": "2026-12-28T03:00:00+00:00"
 },
 "source": "GDELT 2.0 Events (15분 단위 공개 파일)",
 "model": "gemini-2.5-flash",
 "stats": {
  "matched_events": 316,
  "by_category": {
   "maritime": 129,
   "sanctions": 55,
   "fx_macro": 8,
   "oil_commodity": 21,
   "supply_chain": 53,
   "cyber": 50
  },
  "top_places": [
   "United States",
   "Yemen",
   "India",
   "China",
   "Saudi Arabia",
   "Cuba",
   "Russia",
   "Iran"
  ],
  "candidates": 30
 },
 "events": [
  {
   "id": "LIVE-001",
   "lat": 39.9289,
   "lng": 116.388,
   "title": "미국 대중국 AI 반도체 수출 통제 법안 및 중국의 희토류 대응",
   "source": "foxsanantonio.com / kathmandupost.com / naturalnews.com / thedailybeast.com / ec",
   "sources": [
    {
     "url": "https://foxsanantonio.com/news/nation-world/trump-abandons-pledge-to-sign-chip-bill-leaving-china-export-curbs-to-take-effect",
     "domain": "foxsanantonio.com"
    },
    {
     "url": "https://kathmandupost.com/world/2026/12/28/trump-will-not-sign-china-ai-chip-bill-but-will-let-it-become-law",
     "domain": "kathmandupost.com"
    },
    {
     "url": "https://www.naturalnews.com/2026-12-27-trump-leaves-decision-ai-chip-export-curbs.html",
     "domain": "naturalnews.com"
    },
    {
     "url": "https://www.thedailybeast.com/trump-sets-off-alarm-bells-with-frantic-text-to-republicans-about-chip-export-bill",
     "domain": "thedailybeast.com"
    },
    {
     "url": "https://econotimes.com/Trump-Says-He-Will-Not-Sign-China-Chip-Export-Control-Bill-1790006",
     "domain": "econotimes.com"
    },
    {
     "url": "https://www.cbsnews.com/news/trump-chip-export-bill-will-not-sign-allow-to-move-forward/",
     "domain": "cbsnews.com"
    },
    {
     "url": "https://investinglive.com/commodities/beijing-s-no-rare-earth-s-for-you-option-hangs-over-trump-s-ai-chip-decision/",
     "domain": "investinglive.com"
    }
   ],
   "region": "중국",
   "category": "supply_chain",
   "summary": "트럼프 당선인이 대중국 반도체 수출 통제 법안에 직접 서명하지 않고 자동 발효되도록 방치하면서 중국의 희토류 등 맞대응 카드가 부각되고 있다.",
   "impact_industries": [
    "semiconductor",
    "automotive",
    "consumer",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 90,
    "automotive": 60,
    "consumer": 40,
    "energy": 30,
    "manufacturing": 70,
    "chemical": 50
   },
   "risk_score": 90,
   "risk_level": "high",
   "prev_score": 90,
   "created_at": "2026-12-28T02:54:35.967213+00:00",
   "insight": {
    "why_it_matters": "반도체 장비 및 소재 공급망에 직접적인 타격이 예상되며, 중국의 희토류 수출 통제 가능성으로 인해 제조 전반의 원가 압박이 가중될 수 있다.",
    "business_impact": "대중국 수출 의존도가 높은 반도체 및 관련 부품 기업의 공급망 차질 및 조달 비용 상승 우려.",
    "recommended_actions": [
     "대중국 반도체 및 소재 재고 수준 점검",
     "희토류 등 핵심 광물 대체 공급처 다변화 검토",
     "미국 및 중국의 추가 제재 조치 모니터링",
     "법안 자동 발효에 따른 물류 및 통관 지연 가능성 대비"
    ],
    "confidence": 0.85
   }
  },
  {
   "id": "LIVE-002",
   "lat": 35.75,
   "lng": 51.5148,
   "title": "미국의 대이란 석유 수출 제재 강화",
   "source": "newseveryday.com",
   "sources": [
    {
     "url": "https://www.newseveryday.com/articles/65226/20261223/u-s-sanctions-strategy-cripples-iran-s-global-oil-revenue-streams.htm",
     "domain": "newseveryday.com"
    }
   ],
   "region": "이란",
   "category": "sanctions",
   "summary": "미국의 대외 제재 전략이 이란의 글로벌 석유 수익 구조를 강하게 압박하고 있다.",
   "impact_industries": [
    "automotive",
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 20,
    "automotive": 40,
    "consumer": 30,
    "energy": 85,
    "manufacturing": 60,
    "chemical": 75
   },
   "risk_score": 85,
   "risk_level": "high",
   "prev_score": 85,
   "created_at": "2026-12-28T02:54:35.967213+00:00",
   "insight": {
    "why_it_matters": "글로벌 원유 수급 불안정을 초래하여 에너지 가격 변동성을 높이고, 석유화학 원료 가격에 직접적인 영향을 준다.",
    "business_impact": "에너지 비용 상승 및 석유화학 제품 원가 부담 증가.",
    "recommended_actions": [
     "원유 및 에너지 수급선 다변화 계약 검토",
     "석유화학 제품 가격 변동에 따른 마진 방어 전략 수립",
     "중동 지정학 리스크에 따른 해상 운송 비용 모니터링"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-004",
   "lat": 32.0,
   "lng": 53.0,
   "title": "호르무즈 해협 해상 위협 지속",
   "source": "arabtimesonline.com",
   "sources": [
    {
     "url": "https://www.arabtimesonline.com/news/strait-of-hormuz-threat-remains-severe-as-16-vessels-hit-since-dec-1-maritime-incidents-total-251/",
     "domain": "arabtimesonline.com"
    }
   ],
   "region": "이란",
   "category": "maritime",
   "summary": "호르무즈 해협에서의 선박 피격 사건 등 해상 위협이 지속되면서 물류 차질 우려가 커지고 있다.",
   "impact_industries": [
    "automotive",
    "consumer",
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 20,
    "automotive": 50,
    "consumer": 40,
    "energy": 85,
    "manufacturing": 60,
    "chemical": 70
   },
   "risk_score": 85,
   "risk_level": "high",
   "prev_score": 85,
   "created_at": "2026-12-28T02:54:35.967213+00:00",
   "insight": {
    "why_it_matters": "중동발 해상 물류의 핵심 목구멍인 호르무즈 해협의 불안정은 원유 및 화물 운송의 우회와 비용 급증을 유발한다.",
    "business_impact": "중동발 원유 및 원자재 수송 지연, 해상 운임 및 보험료 상승.",
    "recommended_actions": [
     "중동 항로 이용 화물의 우회 경로 확보",
     "해상 보험료 인상분 반영 계약 검토",
     "비상 물류 대응 팀 운영"
    ],
    "confidence": 0.85
   }
  },
  {
   "id": "LIVE-003",
   "lat": 60.0,
   "lng": 100.0,
   "title": "러시아산 LNG 탱커의 EU 항구 진입 러시",
   "source": "hellenicshippingnews.com",
   "sources": [
    {
     "url": "https://www.hellenicshippingnews.com/russian-lng-tankers-race-to-reach-eu-ports-ahead-of-jan-1-ban/",
     "domain": "hellenicshippingnews.com"
    }
   ],
   "region": "러시아",
   "category": "maritime",
   "summary": "내년 1월 1일 금지 조치를 앞두고 러시아산 LNG 운송 선박들이 유럽 항구로 급하게 이동하고 있다.",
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
   "created_at": "2026-12-28T02:54:35.967213+00:00",
   "insight": {
    "why_it_matters": "연말 일시적인 물량 집중으로 인해 유럽 항만 혼잡이 발생하고 향후 글로벌 LNG 수급 경로에 변화가 생긴다.",
    "business_impact": "유럽 지역 에너지 물류 지연 및 글로벌 에너지 가격 변동성 확대 가능성.",
    "recommended_actions": [
     "유럽 항만 물류 상황 점검",
     "동절기 에너지 가격 변동 대비",
     "대체 에너지 조달 방안 검토"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-005",
   "lat": 1.366667,
   "lng": 103.8,
   "title": "싱가포르 엔비디아 반도체 밀수 스캔들 연루 클라우드 기업 조사",
   "source": "thestar.com.my",
   "sources": [
    {
     "url": "https://www.thestar.com.my/aseanplus/aseanplus-news/2026/12/27/singapore-to-charge-megaspeed-on-monday-dec-28-cloud-firm-at-centre-of-nvdia-chip-smuggling-scandal",
     "domain": "thestar.com.my"
    }
   ],
   "region": "싱가포르",
   "category": "supply_chain",
   "summary": "싱가포르 당국이 엔비디아 반도체 밀수 스캔들의 중심에 있는 클라우드 기업에 대한 조치를 진행 중이다.",
   "impact_industries": [
    "semiconductor",
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 80,
    "automotive": 30,
    "consumer": 20,
    "energy": 10,
    "manufacturing": 40,
    "chemical": 10
   },
   "risk_score": 80,
   "risk_level": "high",
   "prev_score": 80,
   "created_at": "2026-12-28T02:54:35.967213+00:00",
   "insight": {
    "why_it_matters": "글로벌 반도체 우회 수출 및 불법 유통 경로에 대한 각국 규제 당국의 감시가 강화되고 있음을 시사한다.",
    "business_impact": "아시아 지역 반도체 유통망 투명성 제고 요구 및 관련 기업의 컴플라이언스 비용 증가.",
    "recommended_actions": [
     "반도체 최종 사용처 및 유통 파트너 컴플라이언스 재점검",
     "아시아 지역 물류 및 우회 수출 리스크 관리 강화",
     "현지 규제 당국 동향 모니터링"
    ],
    "confidence": 0.75
   }
  }
 ]
};
