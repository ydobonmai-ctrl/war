// 자동 생성 파일 (scripts/update_live.py) — 직접 수정하지 마세요
window.LIVE_DATA = {
 "generatedAt": "2027-01-01T03:50:41.497579+00:00",
 "window": {
  "hours": 24,
  "files": 96,
  "until": "2027-01-01T04:00:00+00:00"
 },
 "source": "GDELT 2.0 Events (15분 단위 공개 파일)",
 "model": "gemini-2.5-flash",
 "stats": {
  "matched_events": 362,
  "by_category": {
   "sanctions": 101,
   "oil_commodity": 52,
   "fx_macro": 41,
   "maritime": 92,
   "supply_chain": 43,
   "cyber": 33
  },
  "top_places": [
   "United States",
   "Canada",
   "China",
   "Saudi Arabia",
   "Iran",
   "Yemen",
   "Russia",
   "Cuba"
  ],
  "candidates": 30
 },
 "events": [
  {
   "id": "LIVE-002",
   "lat": 39.8647,
   "lng": -86.2604,
   "title": "미국의 캐나다산 자동차 및 철강 관세 인상",
   "source": "kztv10.com / article.wn.com / cantechletter.com / aljazeera.com / thenews.com.pk",
   "sources": [
    {
     "url": "https://www.kztv10.com/us-news/trump-hits-canada-with-35-auto-tariffs-americans-are-set-to-pay-the-price",
     "domain": "kztv10.com"
    },
    {
     "url": "https://article.wn.com/view/2027/01/01/Already_Battered_by_US_Tariffs_Canada_s_Auto_Industry_Just_G/",
     "domain": "article.wn.com"
    },
    {
     "url": "https://www.cantechletter.com/newswires/proposed-auto-parts-tariff-and-increased-vehicle-tariff-escalates-threat-to-auto-jobs/",
     "domain": "cantechletter.com"
    },
    {
     "url": "https://www.aljazeera.com/news/2027/1/1/us-raises-tariffs-on-canadian-autos-from-25-to-35-percent",
     "domain": "aljazeera.com"
    },
    {
     "url": "https://www.thenews.com.pk/latest/1429799-new-us-tariffs-on-canadian-autos-steel-set-to-take-effect-on-new-years-day-what-to-know",
     "domain": "thenews.com.pk"
    }
   ],
   "region": "미국 / 캐나다",
   "category": "sanctions",
   "summary": "미국이 캐나다산 자동차 및 부품, 철강에 대한 관세를 인상하면서 북미 공급망 전반에 비용 압박과 무역 갈등이 고조되고 있습니다.",
   "impact_industries": [
    "automotive",
    "consumer",
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 30,
    "automotive": 95,
    "consumer": 50,
    "energy": 40,
    "manufacturing": 85,
    "chemical": 40
   },
   "risk_score": 95,
   "risk_level": "high",
   "prev_score": 95,
   "created_at": "2027-01-01T03:50:41.497579+00:00",
   "insight": {
    "why_it_matters": "북미 완성차 및 부품 공급망의 비용 구조가 변화하며 글로벌 자동차 부품 및 완성차 수출 기업의 가격 경쟁력에 영향을 줍니다.",
    "business_impact": "북미 지역에 완성차나 부품을 수출하는 국내 기업의 물류비용 및 관세 부담 증가 리스크가 확대됩니다.",
    "recommended_actions": [
     "북미향 자동차 부품 공급망의 관세 영향 분석",
     "현지 생산 거점과의 조달 비용 비교 검토",
     "바이어와의 판가 및 비용 분담 협상 준비"
    ],
    "confidence": 0.9
   }
  },
  {
   "id": "LIVE-003",
   "lat": 32.0,
   "lng": 53.0,
   "title": "이란 긴장 고조에 따른 국제 유가 상승",
   "source": "wflanews.iheart.com",
   "sources": [
    {
     "url": "https://wflanews.iheart.com/content/2026-12-31-oil-prices-surge-amid-rising-tensions-with-iran/",
     "domain": "wflanews.iheart.com"
    }
   ],
   "region": "이란",
   "category": "oil_commodity",
   "summary": "이란을 둘러싼 지정학적 긴장이 고조되면서 국제 유가 상승 압력이 커지고 있습니다.",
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
    "automotive": 60,
    "consumer": 50,
    "energy": 95,
    "manufacturing": 85,
    "chemical": 90
   },
   "risk_score": 95,
   "risk_level": "high",
   "prev_score": 95,
   "created_at": "2027-01-01T03:50:41.497579+00:00",
   "insight": {
    "why_it_matters": "유가 상승은 기초소재 및 에너지 가격의 동반 상승을 유발하여 전반적인 제조 원가 상승 압력으로 직결됩니다.",
    "business_impact": "석유화학 제품 및 에너지 집약적 제조 공정의 수익성이 둔화될 수 있습니다.",
    "recommended_actions": [
     "유가 연동 원자재 가격 추이 모니터링",
     "에너지 비용 절감 대책 수립",
     "원가 상승분의 제품 가격 전가 가능성 검토"
    ],
    "confidence": 0.85
   }
  },
  {
   "id": "LIVE-001",
   "lat": 32.0,
   "lng": 53.0,
   "title": "호르무즈 해협 및 홍해 해상 물류 차질과 유조선 피격",
   "source": "aljazeera.com / presstv.co.uk / arabnews.com / cyprus-mail.com",
   "sources": [
    {
     "url": "https://www.aljazeera.com/news/liveblog/2026/12/31/iran-war-live-more-tankers-catch-fire-after-hitting-strait-of-hormuz-mines?update=5294800",
     "domain": "aljazeera.com"
    },
    {
     "url": "https://www.presstv.co.uk/Detail/2026/12/31/784552/six-tankers-suffer-explosions-catch-fire-in-strait-of-hormuz",
     "domain": "presstv.co.uk"
    },
    {
     "url": "https://www.arabnews.com/opinion/strait-of-hormuz-is-not-just-a-chokepoint-it-is-a-weapon-3017285",
     "domain": "arabnews.com"
    },
    {
     "url": "https://cyprus-mail.com/2026/12/31/saudi-led-coalition-says-yemens-houthis-have-begun-laying-naval-mines-in-southern-red-sea",
     "domain": "cyprus-mail.com"
    }
   ],
   "region": "이란 / 사우디아라비아",
   "category": "maritime",
   "summary": "호르무즈 해협과 홍해 인근에서 유조선이 해상 기뢰 등으로 피격되고 폭발하며 해상 물류와 에너지 수송망에 위협이 발생하고 있습니다.",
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
    "consumer": 45,
    "energy": 90,
    "manufacturing": 80,
    "chemical": 75
   },
   "risk_score": 90,
   "risk_level": "high",
   "prev_score": 90,
   "created_at": "2027-01-01T03:50:41.497579+00:00",
   "insight": {
    "why_it_matters": "중동 주요 해상 초입의 안보 불안은 원유 및 가스 수송의 직접적인 지연과 운임 상승을 초래하여 에너지 다소모 업종에 부담을 줍니다.",
    "business_impact": "국내 에너지 수급 비용이 상승하고 석유화학 원자재 가격 변동성이 확대되어 제조원가 압박으로 작용합니다.",
    "recommended_actions": [
     "중동 경유 해상 운송 노선 실시간 모니터링",
     "에너지 및 석유화학 원자재 재고 수준 점검",
     "대체 운송 경로 및 우회 방안 검토"
    ],
    "confidence": 0.95
   }
  },
  {
   "id": "LIVE-004",
   "lat": -25.0,
   "lng": 135.0,
   "title": "중국산 철강 관세 인상에 따른 건축 및 원자재 가격 압박",
   "source": "afr.com",
   "sources": [
    {
     "url": "https://www.afr.com/policy/foreign-affairs/developers-warn-chinese-steel-tariffs-will-push-up-new-home-prices-20261231-p61pby",
     "domain": "afr.com"
    }
   ],
   "region": "호주 / 중국",
   "category": "sanctions",
   "summary": "중국산 철강에 대한 관세 부과 우려로 인해 관련 철강 및 원자재 가격이 상승할 위험이 제기되고 있습니다.",
   "impact_industries": [
    "automotive",
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 40,
    "consumer": 30,
    "energy": 20,
    "manufacturing": 80,
    "chemical": 20
   },
   "risk_score": 80,
   "risk_level": "high",
   "prev_score": 80,
   "created_at": "2027-01-01T03:50:41.497579+00:00",
   "insight": {
    "why_it_matters": "철강 등 기초 금속 가격의 변동은 기계, 자동차, 일반 제조 부문의 부품 조달 비용에 영향을 미칩니다.",
    "business_impact": "철강 원자재를 사용하는 제조 및 장치 산업의 원가 부담이 가중됩니다.",
    "recommended_actions": [
     "철강 및 금속 소재 조달 다변화 검토",
     "장기 계약 체결을 통한 가격 변동성 방어",
     "원자재 재고 관리 체계 강화"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-005",
   "lat": 1.43556,
   "lng": 31.3436,
   "title": "우간다 원유 생산 및 수출 개시 예정",
   "source": "newvision.co.ug / ventureburn.com",
   "sources": [
    {
     "url": "https://www.newvision.co.ug/category/news/uganda-sets-january-22-for-first-oil-NV_246558_122026",
     "domain": "newvision.co.ug"
    },
    {
     "url": "https://ventureburn.com/uganda-start-pumping-crude-oil-export-january-22/",
     "domain": "ventureburn.com"
    }
   ],
   "region": "우간다",
   "category": "oil_commodity",
   "summary": "우간다가 원유 생산 및 수출 개시 시점을 앞두고 있어 아프리카 지역의 신규 에너지 공급선으로 부상하고 있습니다.",
   "impact_industries": [
    "energy",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 20,
    "consumer": 10,
    "energy": 60,
    "manufacturing": 30,
    "chemical": 40
   },
   "risk_score": 60,
   "risk_level": "medium",
   "prev_score": 60,
   "created_at": "2027-01-01T03:50:41.497579+00:00",
   "insight": {
    "why_it_matters": "아프리카 지역의 신규 원유 공급원 확보는 글로벌 에너지 수급 지도에 미세한 변화를 줄 수 있습니다.",
    "business_impact": "장기적으로 원유 공급처 다변화 관점에서 긍정적이나 단기 영향은 제한적입니다.",
    "recommended_actions": [
     "아프리카 지역 에너지 개발 동향 파악",
     "글로벌 원유 수급 다변화 추이 모니터링"
    ],
    "confidence": 0.75
   }
  }
 ]
};
