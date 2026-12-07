// 자동 생성 파일 (scripts/update_live.py) — 직접 수정하지 마세요
window.LIVE_DATA = {
 "generatedAt": "2026-12-07T04:19:37.901577+00:00",
 "window": {
  "hours": 24,
  "files": 93,
  "until": "2026-12-07T04:30:00+00:00"
 },
 "source": "GDELT 2.0 Events (15분 단위 공개 파일)",
 "model": "gemini-2.5-flash",
 "stats": {
  "matched_events": 370,
  "by_category": {
   "fx_macro": 17,
   "cyber": 23,
   "oil_commodity": 54,
   "sanctions": 57,
   "maritime": 175,
   "supply_chain": 44
  },
  "top_places": [
   "United States",
   "Iran",
   "Saudi Arabia",
   "China",
   "Russia",
   "Yemen",
   "Israel",
   "Philippines"
  ],
  "candidates": 30
 },
 "events": [
  {
   "id": "LIVE-007",
   "lat": 35.0,
   "lng": 105.0,
   "title": "미국 CIA 국장의 엔비디아 관련 대중국 기술 유출 경고",
   "source": "theepochtimes.com",
   "sources": [
    {
     "url": "https://www.theepochtimes.com/us/cia-chief-on-nvidia-scandal-any-chinese-national-must-share-intel-with-ccp-6133493",
     "domain": "theepochtimes.com"
    }
   ],
   "region": "중국",
   "category": "sanctions",
   "summary": "미국 CIA 수장이 중국 내 인력의 기밀 공유 의무 등을 거론하며 엔비디아 등 첨단 기술 관련 중국의 정보 유출 및 안보 위험을 지적했습니다.",
   "impact_industries": [
    "semiconductor",
    "automotive",
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 95,
    "automotive": 40,
    "consumer": 20,
    "energy": 10,
    "manufacturing": 40,
    "chemical": 10
   },
   "risk_score": 95,
   "risk_level": "high",
   "prev_score": 85,
   "created_at": "2026-12-07T04:19:37.901577+00:00",
   "insight": {
    "why_it_matters": "미·중 기술 패권 경쟁 및 반도체 공급망 통제가 더욱 심화되고 있음을 보여주며, 첨단 반도체 및 인공지능 관련 규제가 강화될 수 있습니다.",
    "business_impact": "고성능 반도체 조달 및 중국 내 연구개발(R&D) 또는 생산 거점을 둔 국내 IT·반도체 기업의 컴플라이언스 부담이 증가합니다.",
    "recommended_actions": [
     "대중국 첨단 반도체 및 AI 칩 수출입 통제 규정 준수 여부 점검",
     "미국 및 동맹국의 추가 대중 제재 동향 실시간 모니터링",
     "핵심 기술 인력 관리 및 보안 체계 강화"
    ],
    "confidence": 0.85
   }
  },
  {
   "id": "LIVE-006",
   "lat": 25.4489,
   "lng": 57.7939,
   "title": "UAE 연안 및 오만만 해역 상선 및 유조선 연쇄 공격·차단",
   "source": "middleeasteye.net / netnewsledger.com",
   "sources": [
    {
     "url": "https://www.middleeasteye.net/live-blog/live-blog-update/centcom-says-commercial-tanker-violating-naval-blockade-disabled-gulf",
     "domain": "middleeasteye.net"
    },
    {
     "url": "https://www.netnewsledger.com/2026/12/06/three-tankers-attacked-off-uae-coast-in-two-days/",
     "domain": "netnewsledger.com"
    }
   ],
   "region": "아랍에미리트",
   "category": "maritime",
   "summary": "오만만 및 UAE 해역에서 상선과 유조선들이 연이어 공격을 받거나 나발 블로커에 의해 차단되는 사건이 발생했습니다.",
   "impact_industries": [
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 20,
    "automotive": 30,
    "consumer": 20,
    "energy": 90,
    "manufacturing": 50,
    "chemical": 60
   },
   "risk_score": 90,
   "risk_level": "high",
   "prev_score": 80,
   "created_at": "2026-12-07T04:19:37.901577+00:00",
   "insight": {
    "why_it_matters": "걸프만과 인접한 핵심 해상 교통로에서의 선박 피격은 원유 및 석유화학 제품 수송망에 직접적인 타격을 줍니다.",
    "business_impact": "중동으로부터의 원유 및 기초유분 도입 차질 우려로 국내 에너지 및 석유화학 업계의 원가 상승 압력이 가중됩니다.",
    "recommended_actions": [
     "중동 해역 통항 선박의 보안 단계 상향 조정",
     "원유 및 석유화학 원료 재고 비축 물량 적정성 재검토",
     "해상 운송 리스크에 따른 비상 대응 매뉴얼 가동 준비"
    ],
    "confidence": 0.9
   }
  },
  {
   "id": "LIVE-002",
   "lat": -25.0,
   "lng": 135.0,
   "title": "사우디아라비아 수도 리야드 고층 빌딩 및 인프라 피격",
   "source": "standard.net.au / theguardian.com / freemalaysiatoday.com / houstonpublicmedia.o",
   "sources": [
    {
     "url": "https://www.standard.net.au/story/9404099/houthi-drone-hits-skyscraper-in-saudi-capital-riyadh/",
     "domain": "standard.net.au"
    },
    {
     "url": "https://www.theguardian.com/world/2026/dec/07/houthis-drone-strike-al-faisaliah-tower-riyadh-farasan-island-power-plant-saudi-arabia",
     "domain": "theguardian.com"
    },
    {
     "url": "https://www.freemalaysiatoday.com/category/world/2026/12/07/houthis-strike-saudi-skyscraper-red-sea-power-plant",
     "domain": "freemalaysiatoday.com"
    },
    {
     "url": "https://www.houstonpublicmedia.org/npr/2026/12/06/g-s1-157736/a-skyscraper-in-saudi-arabias-capital-is-hit-in-attack-claimed-by-iran-backed-houthis/",
     "domain": "houstonpublicmedia.org"
    },
    {
     "url": "https://www.arabnews.com/saudi-arabia/muslim-world-league-gulf-bloc-condemn-houthi-strike-on-riyadh-tower-3015476",
     "domain": "arabnews.com"
    },
    {
     "url": "https://www.channelnewsasia.com/world/saudi-arabia-houthi-strike-skyscraper-riyadh-6608086",
     "domain": "channelnewsasia.com"
    },
    {
     "url": "https://punchng.com/projectile-hits-saudi-arabia-skyscraper-after-houthi-threat/",
     "domain": "punchng.com"
    }
   ],
   "region": "사우디아라비아",
   "category": "maritime",
   "summary": "후티 반군의 소행으로 추정되는 드론 및 투사체 공격이 사우디아라비아 수도 리야드의 고층 빌딩과 발전소 등 인프라를 타격했습니다.",
   "impact_industries": [
    "energy",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 20,
    "consumer": 10,
    "energy": 85,
    "manufacturing": 30,
    "chemical": 40
   },
   "risk_score": 85,
   "risk_level": "high",
   "prev_score": 85,
   "created_at": "2026-12-07T04:19:37.901577+00:00",
   "insight": {
    "why_it_matters": "중동 주요 산유국의 핵심 인프라가 직접적인 공격을 받음에 따라 에너지 공급망 안정성에 대한 우려가 커지고 있습니다.",
    "business_impact": "중동 지역 정세 불안이 심화되면서 에너지 가격 상승 압력과 함께 현지 진출 기업의 보안 리스크가 증대됩니다.",
    "recommended_actions": [
     "사우디아라비아 및 중동 지역 현장 임직원 안전 대책 재점검",
     "에너지 가격 변동에 따른 원가 부담 시뮬레이션 실시",
     "중동 지역 발주 및 물류 지연 가능성 검토"
    ],
    "confidence": 0.9
   }
  },
  {
   "id": "LIVE-001",
   "lat": 32.0,
   "lng": 53.0,
   "title": "호르무즈 해협 인근 미군 F-16 오인 추락 사건",
   "source": "10news.com / rnz.co.nz / channelnewsasia.com / arabnews.com",
   "sources": [
    {
     "url": "https://www.10news.com/us-news/military/f-16-crashed-near-strait-of-hormuz-due-to-incorrect-targeting-by-friendly-aircraft-military-says",
     "domain": "10news.com"
    },
    {
     "url": "https://www.rnz.co.nz/news/world/3062316/us-says-friendly-fire-likely-downed-f-16-near-hormuz",
     "domain": "rnz.co.nz"
    },
    {
     "url": "https://www.channelnewsasia.com/world/american-f16-jet-brought-down-strait-hormuz-6608216",
     "domain": "channelnewsasia.com"
    },
    {
     "url": "https://www.arabnews.com/middle-east/us-military-says-f-16-went-down-near-hormuz-strait-after-incorrect-targeting-by-another-us-aircraft-3015486",
     "domain": "arabnews.com"
    }
   ],
   "region": "이란",
   "category": "maritime",
   "summary": "호르무즈 해협 인근 상공에서 아군기의 오인 타격으로 미군 F-16 전투기가 추락하는 사고가 발생했습니다.",
   "impact_industries": [
    "energy",
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 20,
    "automotive": 30,
    "consumer": 10,
    "energy": 80,
    "manufacturing": 40,
    "chemical": 30
   },
   "risk_score": 80,
   "risk_level": "high",
   "prev_score": 80,
   "created_at": "2026-12-07T04:19:37.901577+00:00",
   "insight": {
    "why_it_matters": "호르무즈 해협은 글로벌 원유 및 에너지 수송의 핵심 초입으로, 군사적 긴장 고조는 해상 운송 리스크를 직접적으로 증대시킵니다.",
    "business_impact": "중동발 에너지 수송선 통항 불안정성이 높아져 해상 운임 및 보험료 상승, 유가 변동성 확대 가능성이 존재합니다.",
    "recommended_actions": [
     "중동 항로를 경유하는 원유 및 원자재 운송 스케줄 점검",
     "대체 에너지 조달 방안 및 비축유 현황 파악",
     "해상 운송 보험료 인상 동향 모니터링"
    ],
    "confidence": 0.9
   }
  },
  {
   "id": "LIVE-004",
   "lat": 28.6667,
   "lng": 77.4333,
   "title": "인도 화학 공장 화재 사고 발생",
   "source": "nyoooz.com",
   "sources": [
    {
     "url": "https://www.nyoooz.com/noida/fire-at-greater-noida-chemical-factory-kills-worker-and-2026-12-06",
     "domain": "nyoooz.com"
    }
   ],
   "region": "인도",
   "category": "supply_chain",
   "summary": "인도 우타르프라데시주 그레이터 노이다 지역의 한 화학 공장에서 화재가 발생해 인명 피해가 보고되었습니다.",
   "impact_industries": [
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 20,
    "consumer": 20,
    "energy": 30,
    "manufacturing": 50,
    "chemical": 80
   },
   "risk_score": 80,
   "risk_level": "high",
   "prev_score": 80,
   "created_at": "2026-12-07T04:19:37.901577+00:00",
   "insight": {
    "why_it_matters": "인도 내 주요 제조 및 화학 거점에서 발생한 사고로, 특정 원료 및 화학제품 공급망에 단기적인 차질이 빚어질 수 있습니다.",
    "business_impact": "해당 지역에서 생산되는 화학 원부자재의 수급 불안정 및 가격 변동 가능성이 존재합니다.",
    "recommended_actions": [
     "인도산 화학 원자재 의존도 높은 품목 리스트업",
     "대체 공급선 확보 가능성 사전 검토",
     "협력 업체의 생산 차질 여부 모니터링"
    ],
    "confidence": 0.85
   }
  },
  {
   "id": "LIVE-003",
   "lat": 50.4333,
   "lng": 30.5167,
   "title": "영국, 러시아 위성 통신망 대상 제재 추진",
   "source": "virginislandsnewsonline.com",
   "sources": [
    {
     "url": "http://www.virginislandsnewsonline.com/en/news/uk-to-sanction-russias-answer-to-starlink-satellite-system",
     "domain": "virginislandsnewsonline.com"
    }
   ],
   "region": "우크라이나",
   "category": "sanctions",
   "summary": "영국 정부가 러시아의 스타링크 대항마 격인 위성 통신 시스템에 대한 독자 제재 절차에 착수했습니다.",
   "impact_industries": [
    "semiconductor"
   ],
   "industry_scores": {
    "semiconductor": 40,
    "automotive": 10,
    "consumer": 10,
    "energy": 20,
    "manufacturing": 20,
    "chemical": 10
   },
   "risk_score": 40,
   "risk_level": "medium",
   "prev_score": 40,
   "created_at": "2026-12-07T04:19:37.901577+00:00",
   "insight": {
    "why_it_matters": "대러시아 제재 범위가 우주 및 위성 통신 인프라 분야로까지 확대되며 관련 기술 공급망에 영향을 미치고 있습니다.",
    "business_impact": "통신 장비 및 위성 부품 관련 글로벌 공급망에서 우회 제재 리스크 점검이 필요해집니다.",
    "recommended_actions": [
     "러시아 연관 통신 및 위성 관련 부품 거래처의 제재 저촉 여부 확인",
     "글로벌 수출입 통제 규정 준수 여부 자체 감사"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-005",
   "lat": 35.0,
   "lng": 105.0,
   "title": "남중국해 중국의 선박 대상 물대포 발사",
   "source": "bordermail.com.au",
   "sources": [
    {
     "url": "https://www.bordermail.com.au/story/9404007/china-fires-water-cannon-at-vessel-in-south-china-sea/",
     "domain": "bordermail.com.au"
    }
   ],
   "region": "중국",
   "category": "maritime",
   "summary": "중국 해경이 남중국해 해역에서 특정 선박을 향해 물대포를 발사하며 영유권 갈등에 따른 해상 긴장이 고조되었습니다.",
   "impact_industries": [
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 30,
    "automotive": 30,
    "consumer": 20,
    "energy": 30,
    "manufacturing": 40,
    "chemical": 30
   },
   "risk_score": 40,
   "risk_level": "medium",
   "prev_score": 40,
   "created_at": "2026-12-07T04:19:37.901577+00:00",
   "insight": {
    "why_it_matters": "세계 물류의 핵심 요충지인 남중국해에서의 우발적 충돌 가능성은 아시아 역내 해상 물류 전반에 위협 요인으로 작용합니다.",
    "business_impact": "한국 기업의 대(對)아세안 및 유럽 수출입 물류비용 증가와 운송 기간 지연 우려가 있습니다.",
    "recommended_actions": [
     "남중국해 항로를 이용하는 해상 화물 선적 스케줄 점검",
     "대체 항로 활용 가능성 및 운송 리스크 분산 방안 검토"
    ],
    "confidence": 0.85
   }
  },
  {
   "id": "LIVE-008",
   "lat": 31.7667,
   "lng": 35.2333,
   "title": "요르단강 서안 지역 종교 시설 공격 및 EU의 대이스라엘 제재 검토",
   "source": "odnako.org",
   "sources": [
    {
     "url": "https://www.odnako.org/west-bank-extremist-settlers-attack-two-churches-and-a-monastery-meloni-considers-tougher-sanctions-with-the-eu/",
     "domain": "odnako.org"
    }
   ],
   "region": "이스라엘",
   "category": "sanctions",
   "summary": "서안 지역 내 극단주의 정착민들의 종교 시설 공격과 관련해 유럽연합(EU) 차원에서 강도 높은 제재 조치가 검토되고 있습니다.",
   "impact_industries": [
    "energy"
   ],
   "industry_scores": {
    "semiconductor": 20,
    "automotive": 20,
    "consumer": 10,
    "energy": 40,
    "manufacturing": 30,
    "chemical": 30
   },
   "risk_score": 40,
   "risk_level": "medium",
   "prev_score": 40,
   "created_at": "2026-12-07T04:19:37.901577+00:00",
   "insight": {
    "why_it_matters": "중동 분쟁이 서안 지구 등 인접 지역으로 확산되면서 국제사회의 제재 움직임이 다각화되고 있습니다.",
    "business_impact": "중동 지역 지정학적 리스크 확대가 글로벌 교역 위축 및 환율·금융시장 변동성에 간접적인 영향을 미칠 수 있습니다.",
    "recommended_actions": [
     "이스라엘 및 인근 중동 지역 관련 프로젝트의 계약 조건 및 리스크 검토",
     "국제 제재 확대에 따른 글로벌 공급망 파급 효과 분석"
    ],
    "confidence": 0.8
   }
  }
 ]
};
