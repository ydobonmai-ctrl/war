// 자동 생성 파일 (scripts/update_live.py) — 직접 수정하지 마세요
window.LIVE_DATA = {
 "generatedAt": "2026-12-19T02:17:21.394113+00:00",
 "window": {
  "hours": 24,
  "files": 96,
  "until": "2026-12-19T02:15:00+00:00"
 },
 "source": "GDELT 2.0 Events (15분 단위 공개 파일)",
 "model": "gemini-2.5-flash",
 "stats": {
  "matched_events": 503,
  "by_category": {
   "fx_macro": 56,
   "sanctions": 117,
   "supply_chain": 105,
   "cyber": 31,
   "oil_commodity": 53,
   "maritime": 141
  },
  "top_places": [
   "United States",
   "China",
   "India",
   "Iran",
   "Yemen",
   "Russia",
   "Canada",
   "Nigeria"
  ],
  "candidates": 30
 },
 "events": [
  {
   "id": "LIVE-001",
   "lat": 35.0,
   "lng": 105.0,
   "title": "미국 대중국 첨단 반도체 수출 통제 및 추적 규칙 강화",
   "source": "econotimes.com / sandiegouniontribune.com / channelnewsasia.com / whittierdailyn",
   "sources": [
    {
     "url": "https://econotimes.com/US-drafts-chip-tracking-rule-to-disable-restricted-exports-to-China-1788075",
     "domain": "econotimes.com"
    },
    {
     "url": "https://www.sandiegouniontribune.com/2026/12/18/foxconn-taiwan-probe-china-chips/",
     "domain": "sandiegouniontribune.com"
    },
    {
     "url": "https://www.channelnewsasia.com/world/megaspeed-indonesia-us-blacklist-nvidia-6726436",
     "domain": "channelnewsasia.com"
    },
    {
     "url": "https://econotimes.com/Research-firm-CEO-disputes-Lutnick-on-US-export-blacklist-1788042",
     "domain": "econotimes.com"
    },
    {
     "url": "https://www.whittierdailynews.com/2026/12/18/feds-says-2-suspects-in-case-of-200-million-of-stolen-nvidia-chips-are-illegally-in-the-u-s/",
     "domain": "whittierdailynews.com"
    }
   ],
   "region": "중국",
   "category": "supply_chain",
   "summary": "미국이 중국산 차량 관련 규제 및 제한 수출품 추적 규칙을 추진하고 있으며, 엔비디아 칩 조사 및 블랙리스트 관련 논란이 이어지고 있음.",
   "impact_industries": [
    "semiconductor",
    "automotive",
    "consumer",
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 95,
    "automotive": 80,
    "consumer": 40,
    "energy": 20,
    "manufacturing": 75,
    "chemical": 10
   },
   "risk_score": 95,
   "risk_level": "high",
   "prev_score": 95,
   "created_at": "2026-12-19T02:17:21.394113+00:00",
   "insight": {
    "why_it_matters": "반도체 공급망 전반에 걸쳐 미·중 갈등이 심화되면서 관련 부품 조달 및 완제품 생산에 직접적인 타격을 줄 수 있음.",
    "business_impact": "대중국 수출 의존도가 높은 반도체 및 자동차 부품 기업의 공급선 재편과 규제 준수 비용 증가가 우려됨.",
    "recommended_actions": [
     "미국의 대중국 반도체 수출 통제 및 추적 규칙 세부 내용 모니터링",
     "사내 공급망 내 제한 품목 포함 여부 전수 조사",
     "대체 원부자재 및 우회 공급 경로 검토"
    ],
    "confidence": 0.9
   }
  },
  {
   "id": "LIVE-002",
   "lat": 15.3547,
   "lng": 44.2067,
   "title": "예멘 후티 반군 발전소 타격 및 EU의 러시아 유조선·그림자 함대 제재",
   "source": "tribune.com.pk / hellenicshippingnews.com / presstv.co.uk",
   "sources": [
    {
     "url": "https://tribune.com.pk/story/2646169/yemens-houthis-report-saudi-strike-on-power-station-in-al-hudaydah-province",
     "domain": "tribune.com.pk"
    },
    {
     "url": "https://www.hellenicshippingnews.com/eu-targets-russian-tankers-and-shadow-fleet-in-new-adopted-package/",
     "domain": "hellenicshippingnews.com"
    },
    {
     "url": "https://www.presstv.co.uk/Detail/2026/12/18/783489/persian-gulf-strait-authority-offers-special-consideration-to-vessels-violating-hormuz-transit-rules",
     "domain": "presstv.co.uk"
    }
   ],
   "region": "예멘, 러시아, 중동",
   "category": "maritime",
   "summary": "예멘 지역의 전력소 공격 발생 및 EU가 러시아 유조선과 그림자 함대를 대상으로 한 새로운 제재 패키지를 채택함.",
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
    "manufacturing": 60,
    "chemical": 50
   },
   "risk_score": 85,
   "risk_level": "high",
   "prev_score": 85,
   "created_at": "2026-12-19T02:17:21.394113+00:00",
   "insight": {
    "why_it_matters": "중동 및 해상 물류 요충지의 안보 불안과 EU의 해운 제재가 맞물려 에너지 공급 및 해상 운송 비용에 변동성을 초래함.",
    "business_impact": "유가 변동성 확대 및 해상 운송 경로 우회로 인한 물류비 상승 가능성 존재.",
    "recommended_actions": [
     "주요 해상 운송 경로의 보안 상황 및 운임 추이 점검",
     "에너지 조달 다변화 및 장기 계약 조건 확인",
     "물류비 상승에 따른 비상 예산 계획 수립"
    ],
    "confidence": 0.85
   }
  },
  {
   "id": "LIVE-003",
   "lat": 53.1271,
   "lng": 18.02,
   "title": "유럽, 세르비아 폭발 사고 이후 TNT 생산 시설 확대 추진",
   "source": "defensenews.com",
   "sources": [
    {
     "url": "https://www.defensenews.com/global/europe/2026/12/18/after-serbian-explosives-plant-blast-europe-rushes-to-expand-tnt-production/",
     "domain": "defensenews.com"
    }
   ],
   "region": "폴란드, 유럽",
   "category": "supply_chain",
   "summary": "세르비아 폭발물 공장 사고 이후 유럽 국가들이 TNT 등 관련 화학·방산 물자 생산 시설 확충에 나섬.",
   "impact_industries": [
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 0,
    "automotive": 10,
    "consumer": 10,
    "energy": 30,
    "manufacturing": 70,
    "chemical": 85
   },
   "risk_score": 85,
   "risk_level": "high",
   "prev_score": 85,
   "created_at": "2026-12-19T02:17:21.394113+00:00",
   "insight": {
    "why_it_matters": "유럽 내 기초 화학 및 관련 원자재 수급 구조에 변화가 생기며 글로벌 화학 공급망에 파급효과를 미칠 수 있음.",
    "business_impact": "유럽 지역의 화학 원료 수급 경쟁 심화 및 가격 변동 가능성.",
    "recommended_actions": [
     "유럽 지역 주요 화학 원료 공급선 현황 파악",
     "대체 수입선 발굴 및 재고 수준 점검"
    ],
    "confidence": 0.75
   }
  },
  {
   "id": "LIVE-005",
   "lat": -31.3667,
   "lng": -56.9333,
   "title": "우루과이 해상 석유 탐사 프로젝트 법원 판결로 중단",
   "source": "royaldutchshellplc.com",
   "sources": [
    {
     "url": "https://royaldutchshellplc.com/2026/12/19/shells-offshore-oil-ambitions-in-uruguay-hit-judicial-barrier-as-court-orders-suspension-of-exploration-in-nations-whale-and-dolphin-sanctuary/",
     "domain": "royaldutchshellplc.com"
    }
   ],
   "region": "우루과이",
   "category": "oil_commodity",
   "summary": "우루과이 법원이 환경 보호 구역 내 해상 석유 탐사 활동에 대해 일시 중단 명령을 내림.",
   "impact_industries": [
    "energy",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 0,
    "automotive": 10,
    "consumer": 20,
    "energy": 65,
    "manufacturing": 30,
    "chemical": 40
   },
   "risk_score": 65,
   "risk_level": "medium",
   "prev_score": 65,
   "created_at": "2026-12-19T02:17:21.394113+00:00",
   "insight": {
    "why_it_matters": "환경 규제 강화로 인한 자원 개발 프로젝트의 불확실성이 커지며 장기 에너지 수급 계획에 영향을 미칠 수 있음.",
    "business_impact": "남미 지역 에너지 개발 프로젝트 관련 리스크 관리 필요성 증대.",
    "recommended_actions": [
     "해외 자원 개발 및 관련 프로젝트의 규제 리스크 검토",
     "ESG 기준 준수 여부 점검"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-004",
   "lat": 35.0,
   "lng": 105.0,
   "title": "파키스탄 과다르 항만 중국 운영사 관련 운영 차질 발생",
   "source": "ianslive.in",
   "sources": [
    {
     "url": "https://ianslive.in/pakistans-gwadar-port-faces-challenges-as-chinese-operator-shifts-operations-report--20261218164802",
     "domain": "ianslive.in"
    }
   ],
   "region": "파키스탄",
   "category": "maritime",
   "summary": "중국 운영사의 운영 조정으로 인해 파키스탄 과다르 항만이 운영상 차질과 도전에 직면함.",
   "impact_industries": [
    "consumer",
    "energy",
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 30,
    "consumer": 40,
    "energy": 40,
    "manufacturing": 50,
    "chemical": 20
   },
   "risk_score": 50,
   "risk_level": "medium",
   "prev_score": 50,
   "created_at": "2026-12-19T02:17:21.394113+00:00",
   "insight": {
    "why_it_matters": "남아시아 주요 항만의 물류 정체가 발생할 경우 인근 지역 물류 흐름 및 공급망 안정성에 부정적 영향.",
    "business_impact": "해당 지역을 경유하는 화물의 선적 지연 및 물류비용 증가 우려.",
    "recommended_actions": [
     "남아시아 항만 물류 현황 및 대체 항로 확인",
     "현지 물류 파트너와의 소통 채널 유지"
    ],
    "confidence": 0.7
   }
  }
 ]
};
