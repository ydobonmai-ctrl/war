// 자동 생성 파일 (scripts/update_live.py) — 직접 수정하지 마세요
window.LIVE_DATA = {
 "generatedAt": "2026-12-29T04:41:46.606709+00:00",
 "window": {
  "hours": 24,
  "files": 96,
  "until": "2026-12-29T04:45:00+00:00"
 },
 "source": "GDELT 2.0 Events (15분 단위 공개 파일)",
 "model": "gemini-2.5-flash",
 "stats": {
  "matched_events": 412,
  "by_category": {
   "sanctions": 89,
   "maritime": 112,
   "oil_commodity": 40,
   "supply_chain": 88,
   "fx_macro": 51,
   "cyber": 32
  },
  "top_places": [
   "United States",
   "China",
   "Cuba",
   "Iran",
   "India",
   "Mozambique",
   "Saudi Arabia",
   "Yemen"
  ],
  "candidates": 30
 },
 "events": [
  {
   "id": "LIVE-006",
   "lat": 26.1799,
   "lng": 56.2477,
   "title": "오만만 호르무즈 해협 인근에서 유조선 2척 폭발 사고 발생",
   "source": "middleeasteye.net",
   "sources": [
    {
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/two-oil-tankers-explode-near-oman-strait-hormuz-irgc",
     "domain": "middleeasteye.net"
    }
   ],
   "region": "오만",
   "category": "maritime",
   "summary": "전략적 원유 수송로인 호르무즈 해협 인근 오만만에서 유조선 두 척이 폭발하는 사고가 발생함.",
   "impact_industries": [
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 30,
    "consumer": 20,
    "energy": 95,
    "manufacturing": 70,
    "chemical": 80
   },
   "risk_score": 95,
   "risk_level": "high",
   "prev_score": 95,
   "created_at": "2026-12-29T04:41:46.606709+00:00",
   "insight": {
    "why_it_matters": "핵심 원유 수송 목인 호르무즈 해협의 지정학적 리스크가 급증하며 글로벌 에너지 공급망에 직접적인 타격 우려.",
    "business_impact": "유가 급등 및 중동발 해상 운송비, 보험료 상승 압박.",
    "recommended_actions": [
     "중동 발송 해상 화물의 운송 경로 및 안전 현황 확인",
     "유가 상승에 따른 원부자재 비용 변동 시나리오 작성",
     "해상 보험료 인상 여부 모니터링"
    ],
    "confidence": 0.9
   }
  },
  {
   "id": "LIVE-001",
   "lat": 35.0,
   "lng": 105.0,
   "title": "싱가포르, 엔비디아 AI 서버 및 반도체 불법 이전 혐의로 메가스피드 기소",
   "source": "talkradio1059.iheart.com / nbcnews.com / livemint.com",
   "sources": [
    {
     "url": "https://talkradio1059.iheart.com/content/2026-12-28-prosecutors-charge-megaspeed-in-singapore-over-nvidia-chips/",
     "domain": "talkradio1059.iheart.com"
    },
    {
     "url": "https://www.nbcnews.com/world/asia/singapore-formally-charges-megaspeed-conspiring-transfer-nvidia-chips-rcna616693",
     "domain": "nbcnews.com"
    },
    {
     "url": "https://www.livemint.com/companies/news/chip-smuggling-scandal-singapore-charges-megaspeed-over-illegal-transfer-of-ai-servers-worth-160-million-to-china-11798507008605.html",
     "domain": "livemint.com"
    }
   ],
   "region": "싱가포르",
   "category": "supply_chain",
   "summary": "싱가포르 검찰이 대규모 AI 서버와 엔비디아 칩을 중국으로 불법 이전하려 한 혐의로 메가스피드를 정식 기소함.",
   "impact_industries": [
    "semiconductor",
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 90,
    "automotive": 20,
    "consumer": 10,
    "energy": 10,
    "manufacturing": 40,
    "chemical": 10
   },
   "risk_score": 90,
   "risk_level": "high",
   "prev_score": 80,
   "created_at": "2026-12-29T04:41:46.606709+00:00",
   "insight": {
    "why_it_matters": "미국의 대중국 반도체 수출 통제망을 우회하려는 밀수 경로가 적발된 사례로, 싱가포르 등 주요 중계지의 규제 집행이 강화될 것임.",
    "business_impact": "중계 무역을 통해 반도체를 수급하는 기업들의 물류 지연 및 통관 검사 강화 가능성 증대.",
    "recommended_actions": [
     "싱가포르 및 동남아 우회 경로의 수출입 서류 적법성 점검",
     "반도체 및 AI 서버 품목의 최종 사용자 확인서 철저 관리",
     "세관 통관 지연에 대비한 안전 재고 확보"
    ],
    "confidence": 0.95
   }
  },
  {
   "id": "LIVE-002",
   "lat": 55.7522,
   "lng": 37.6156,
   "title": "유럽, 가스 재고 최저 수준 속 러시아산 LNG 금지 조치 시행",
   "source": "oilprice.com",
   "sources": [
    {
     "url": "https://oilprice.com/Energy/Crude-Oil/Europes-Russian-LNG-Ban-Arrives-With-Gas-Storage-at-Five-Year-Low.html",
     "domain": "oilprice.com"
    }
   ],
   "region": "러시아/유럽",
   "category": "oil_commodity",
   "summary": "유럽 내 가스 저장고가 5년 내 최저치를 기록한 상황에서 러시아산 LNG 금지 조치가 본격적으로 적용됨.",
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
    "energy": 85,
    "manufacturing": 75,
    "chemical": 70
   },
   "risk_score": 85,
   "risk_level": "high",
   "prev_score": 85,
   "created_at": "2026-12-29T04:41:46.606709+00:00",
   "insight": {
    "why_it_matters": "유럽 지역의 에너지 공급 부족 심화 및 글로벌 에너지 가격 변동성 확대 요인으로 작용함.",
    "business_impact": "유럽에 생산 거점을 둔 제조 및 화학 기업의 에너지 비용 상승 압박.",
    "recommended_actions": [
     "유럽 법인의 에너지 수급 비용 변동 모니터링",
     "에너지 효율화 및 대체 연료 전환 가능성 검토",
     "글로벌 에너지 가격 급등에 따른 원가 상승분 반영 여부 검토"
    ],
    "confidence": 0.9
   }
  },
  {
   "id": "LIVE-003",
   "lat": 30.7807,
   "lng": 121.102,
   "title": "미국, 중국 주요 메모리 칩 제조업체 제재 일부 해제",
   "source": "emsnow.com",
   "sources": [
    {
     "url": "https://www.emsnow.com/us-removes-ban-from-chinas-premiere-memory-chip-maker-to-allow-more-dram-to-flow-to-federal-contractors/",
     "domain": "emsnow.com"
    }
   ],
   "region": "중국",
   "category": "supply_chain",
   "summary": "미국이 연방 계약업체들에 대한 DRAM 공급 원활화를 위해 중국 주요 메모리 칩 메이커에 대한 제재를 일부 해제함.",
   "impact_industries": [
    "semiconductor",
    "automotive",
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 85,
    "automotive": 40,
    "consumer": 30,
    "energy": 10,
    "manufacturing": 50,
    "chemical": 20
   },
   "risk_score": 85,
   "risk_level": "high",
   "prev_score": 90,
   "created_at": "2026-12-29T04:41:46.606709+00:00",
   "insight": {
    "why_it_matters": "미중 반도체 공급망 통제 정책의 미세 조정 가능성을 보여주며, 특정 품목의 수급 숨통이 트일 수 있음.",
    "business_impact": "글로벌 메모리 반도체 가격 및 조달 환경에 혼조세 또는 유연성 부여.",
    "recommended_actions": [
     "메모리 반도체 조달선 다변화 전략 재점검",
     "미국 연방 계약 연계 공급망의 규제 변화 주시",
     "DRAM 가격 변동성에 따른 구매 계약 조건 협상"
    ],
    "confidence": 0.85
   }
  },
  {
   "id": "LIVE-005",
   "lat": 32.0,
   "lng": 53.0,
   "title": "이란, 에너지 부족 심화로 정부 사무실 및 기관 재폐쇄",
   "source": "naharnet.com",
   "sources": [
    {
     "url": "https://naharnet.com/stories/en/324582-iran-to-close-offices-again-over-energy-shortage",
     "domain": "naharnet.com"
    }
   ],
   "region": "이란",
   "category": "oil_commodity",
   "summary": "심각한 에너지 부족 문제로 인해 이란 정부가 사무실과 기관을 다시 폐쇄하기로 결정함.",
   "impact_industries": [
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 20,
    "consumer": 10,
    "energy": 80,
    "manufacturing": 50,
    "chemical": 60
   },
   "risk_score": 80,
   "risk_level": "high",
   "prev_score": 80,
   "created_at": "2026-12-29T04:41:46.606709+00:00",
   "insight": {
    "why_it_matters": "중동 지역의 만성적인 에너지 및 전력난이 행정 및 산업 마비로 이어지며 지역 공급망 불안정성 가중.",
    "business_impact": "중동 인근 지역 원유 및 가스 관련 행정 절차 지연 가능성.",
    "recommended_actions": [
     "중동 지역 연계 공급망 및 물류 행정 지연 리스크 파악",
     "원유 및 원자재 시장 수급 동향 모니터링",
     "대체 조달선 확보 방안 사전 검토"
    ],
    "confidence": 0.85
   }
  },
  {
   "id": "LIVE-004",
   "lat": 1.366667,
   "lng": 103.8,
   "title": "싱가포르, 메이뱅크 사이버 침해 이후 금융기관에 주의보 발령",
   "source": "channelnewsasia.com",
   "sources": [
    {
     "url": "https://www.channelnewsasia.com/watch/singapore-alerts-financial-institutions-take-precautions-after-maybank-cyber-breach-6739896",
     "domain": "channelnewsasia.com"
    }
   ],
   "region": "싱가포르",
   "category": "cyber",
   "summary": "싱가포르 내 금융기관들이 최근 발생한 메이뱅크 사이버 침해 사건과 관련해 보안 주의보를 발령하고 예방 조치에 나섬.",
   "impact_industries": [],
   "industry_scores": {
    "semiconductor": 20,
    "automotive": 10,
    "consumer": 20,
    "energy": 20,
    "manufacturing": 30,
    "chemical": 10
   },
   "risk_score": 30,
   "risk_level": "low",
   "prev_score": 30,
   "created_at": "2026-12-29T04:41:46.606709+00:00",
   "insight": {
    "why_it_matters": "동남아 지역에 진출한 글로벌 기업들의 금융 거래 및 자금 관리 시스템에 대한 사이버 보안 리스크가 부각됨.",
    "business_impact": "현지 자회사 및 물류 파트너사의 금융 IT 시스템 보안 강화 요구 증대.",
    "recommended_actions": [
     "동남아 진출 법인의 금융 결제 및 IT 인프라 보안 점검",
     "임직원 대상 피싱 및 사이버 위협 교육 실시",
     "핵심 협력사의 보안 취약점 여부 확인"
    ],
    "confidence": 0.85
   }
  }
 ]
};
