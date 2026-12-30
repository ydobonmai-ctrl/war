// 자동 생성 파일 (scripts/update_live.py) — 직접 수정하지 마세요
window.LIVE_DATA = {
 "generatedAt": "2026-12-30T03:34:15.921204+00:00",
 "window": {
  "hours": 24,
  "files": 96,
  "until": "2026-12-30T03:30:00+00:00"
 },
 "source": "GDELT 2.0 Events (15분 단위 공개 파일)",
 "model": "gemini-2.5-flash",
 "stats": {
  "matched_events": 379,
  "by_category": {
   "oil_commodity": 30,
   "maritime": 138,
   "sanctions": 75,
   "fx_macro": 46,
   "supply_chain": 59,
   "cyber": 31
  },
  "top_places": [
   "United States",
   "Yemen",
   "Cuba",
   "Saudi Arabia",
   "China",
   "India",
   "United Kingdom",
   "Iran"
  ],
  "candidates": 30
 },
 "events": [
  {
   "id": "LIVE-001",
   "lat": 16.7699,
   "lng": 42.7313,
   "title": "예멘 후티 반군의 사우디 및 이라크 인근 해상 유조선·에너지 시설 공격",
   "source": "bignewsnetwork.com / zerohedge.com / oilprice.com / gulfnews.com / middle-east-o",
   "sources": [
    {
     "url": "http://www.bignewsnetwork.com/news/279532421/yemen-houthis-claim-attacks-on-energy-facilities-airport-in-saudi-arabia",
     "domain": "bignewsnetwork.com"
    },
    {
     "url": "https://www.zerohedge.com/geopolitical/least-35-killed-massive-saudi-strike-red-sea-port-city-houthis-say",
     "domain": "zerohedge.com"
    },
    {
     "url": "https://oilprice.com/Latest-Energy-News/World-News/Houthis-Saudi-Airstrike-Kills-at-Least-35-in-Red-Sea-Port-City.html",
     "domain": "oilprice.com"
    },
    {
     "url": "https://gulfnews.com/world/mena/india-condemns-hormuz-ship-attack-that-killed-seafarer-16-other-indians-safe-1.500799685",
     "domain": "gulfnews.com"
    },
    {
     "url": "https://middle-east-online.com/en/tanker-attacked-iraq-another-hormuz",
     "domain": "middle-east-online.com"
    },
    {
     "url": "https://www.arabnews.com/middle-east/tanker-attacked-off-iraq-another-in-hormuz-ukmto-says-3018171",
     "domain": "arabnews.com"
    }
   ],
   "region": "중동, 사우디아라비아, 이라크",
   "category": "maritime",
   "summary": "예멘 후티 반군이 사우디아라비아의 에너지 시설 및 홍해 항구 도시를 공격하고 호르무즈 해협 인근에서 유조선을 공격해 인명 피해가 발생함에 따라 중동 해상 물류 및 에너지 공급망의 불안정성이 급증하고 있습니다.",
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
    "energy": 90,
    "manufacturing": 60,
    "chemical": 70
   },
   "risk_score": 90,
   "risk_level": "high",
   "prev_score": 90,
   "created_at": "2026-12-30T03:34:15.921204+00:00",
   "insight": {
    "why_it_matters": "호르무즈 해협과 홍해는 한국으로 향하는 원유 및 가스 수송의 핵심 관문이며, 연이은 선박 피격은 운임 상승과 보험료 할증, 공급 지연으로 직결됩니다.",
    "business_impact": "에너지 원자재 수입 비용 증가 및 해상 운송 경로 우회로 인한 납기 지연 리스크가 확대됩니다.",
    "recommended_actions": [
     "중동 항로를 이용하는 원유 및 가스 도입선의 운항 상황 실시간 모니터링",
     "대체 공급선 및 비축유 현황 점검",
     "해상 운임 및 보험료 인상분에 대한 비용 상승 시나리오 분석"
    ],
    "confidence": 0.95
   }
  },
  {
   "id": "LIVE-003",
   "lat": 39.9289,
   "lng": 116.388,
   "title": "미국의 대중국 반도체 규제 및 창신메모리(CXMT) 블랙록 해제 관련 법적 공방",
   "source": "itechpost.com / thenextweb.com / ibtimes.com.au",
   "sources": [
    {
     "url": "https://www.itechpost.com/articles/238173/20261229/changxin-memory-technologies-removed-pentagon-blacklist-after-court-ruling.htm",
     "domain": "itechpost.com"
    },
    {
     "url": "https://thenextweb.com/news/us-chip-law-china-open-weight-ai-models-distillation-list",
     "domain": "thenextweb.com"
    },
    {
     "url": "https://www.ibtimes.com.au/nvidia-shares-china-ai-chip-export-law-1882278",
     "domain": "ibtimes.com.au"
    }
   ],
   "region": "중국, 미국",
   "category": "sanctions",
   "summary": "중국 메모리 반도체 기업 창신메모리가 법원 판결로 펜타곤 블랙리스트에서 제외된 가운데, 미국과 중국 간의 첨단 AI 칩 및 반도체 장비 수출 통제 규제와 오픈 웨이트 AI 모델 관련 정책이 계속해서 충돌하고 있습니다.",
   "impact_industries": [
    "semiconductor",
    "consumer",
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 90,
    "automotive": 30,
    "consumer": 40,
    "energy": 10,
    "manufacturing": 50,
    "chemical": 20
   },
   "risk_score": 90,
   "risk_level": "high",
   "prev_score": 90,
   "created_at": "2026-12-30T03:34:15.921204+00:00",
   "insight": {
    "why_it_matters": "글로벌 반도체 공급망 및 AI 기술 통제 정책의 변화는 국내 반도체 제조사 및 IT 공급망 전반에 직접적인 영향을 미칩니다.",
    "business_impact": "중국 반도체 기업의 제재 완화 조치와 미국의 추가 수출 통제 법안이 겹치면서 글로벌 반도체 시장의 불확실성이 지속됩니다.",
    "recommended_actions": [
     "미국 상무부의 대중국 반도체 수출 통제 가이드라인 개정 사항 확인",
     "국내 반도체 및 부품 공급망의 중국 의존도 분석 및 대체선 확보"
    ],
    "confidence": 0.85
   }
  },
  {
   "id": "LIVE-005",
   "lat": -25.0,
   "lng": 135.0,
   "title": "글로벌 LNG 투자 붐에 따른 과공급 우려 및 지정학적 에너지 무기화",
   "source": "hotair.com / oilprice.com / marketplace.org",
   "sources": [
    {
     "url": "https://hotair.com/headlines/2026/12/29/320-billion-lng-investment-boom-revives-oversupply-fears-n3822300",
     "domain": "hotair.com"
    },
    {
     "url": "https://oilprice.com/Energy/Crude-Oil/Analysts-Question-Cubas-Threat-to-US-Oil-and-LNG-Exports.html",
     "domain": "oilprice.com"
    },
    {
     "url": "https://www.marketplace.org/story/2026/12/29/how-geopolitics-weaponized-energy-in-2026",
     "domain": "marketplace.org"
    }
   ],
   "region": "호주, 베네수엘라, 쿠바",
   "category": "oil_commodity",
   "summary": "대규모 LNG 투자가 이어지며 과공급 우려가 제기되는 한편, 지정학적 리스크로 인해 에너지 자원이 외교 및 안보 수단으로 무기화되는 현상이 지속되고 있습니다.",
   "impact_industries": [
    "consumer",
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 30,
    "consumer": 40,
    "energy": 85,
    "manufacturing": 60,
    "chemical": 70
   },
   "risk_score": 85,
   "risk_level": "high",
   "prev_score": 85,
   "created_at": "2026-12-30T03:34:15.921204+00:00",
   "insight": {
    "why_it_matters": "에너지 가격 변동성과 공급망 무기화는 제조원가에 직접적인 타격을 주며 장기 조달 계획에 차질을 빚을 수 있습니다.",
    "business_impact": "석유 및 LNG 등 에너지 상품 가격의 변동성 확대가 제조업 및 화학 산업의 투입 비용에 부담을 가중합니다.",
    "recommended_actions": [
     "주요 에너지원별 가격 추이 및 장기 수급 계약 조건 모니터링",
     "에너지 효율화 및 원가 절감 방안 검토"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-002",
   "lat": 55.7522,
   "lng": 37.6156,
   "title": "영국, '사할린 II' 프로젝트 제재 면제 연장 및 미쓰이의 핵심 마일스톤 확인",
   "source": "royaldutchshellplc.com",
   "sources": [
    {
     "url": "https://royaldutchshellplc.com/2026/12/29/britain-extends-sakhalin-ii-sanctions-exemptions-into-2027-as-japans-mitsui-confirms-a-key-corporate-milestone/",
     "domain": "royaldutchshellplc.com"
    }
   ],
   "region": "러시아, 영국",
   "category": "sanctions",
   "summary": "영국 정부가 사할린 II 에너지 프로젝트 관련 제재 면제 조치를 연장했으며, 일본 미쓰이 등 주요 기업들이 관련 참여를 유지하는 등 대러 제재 속에서도 에너지 확보를 위한 예외 조치가 지속되고 있습니다.",
   "impact_industries": [
    "energy",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 0,
    "automotive": 10,
    "consumer": 20,
    "energy": 80,
    "manufacturing": 30,
    "chemical": 40
   },
   "risk_score": 80,
   "risk_level": "high",
   "prev_score": 80,
   "created_at": "2026-12-30T03:34:15.921204+00:00",
   "insight": {
    "why_it_matters": "글로벌 제재 기조 속에서도 특정 에너지 프로젝트에 대한 예외적 연장은 LNG 등 자원 수급의 유연성을 제공하는 요인입니다.",
    "business_impact": "국제 에너지 시장의 수급 변동성을 완화하는 요인으로 작용하나, 제재 규정 준수를 위한 법적 모니터링이 상시 요구됩니다.",
    "recommended_actions": [
     "러시아 연계 에너지 프로젝트 관련 글로벌 제재 변화 추이 파악",
     "LNG 도입 계약 조건 및 법적 리스크 재검토"
    ],
    "confidence": 0.85
   }
  },
  {
   "id": "LIVE-004",
   "lat": 36.17,
   "lng": -119.746,
   "title": "미국 완성차 업체들의 대규모 관세 환급 진행",
   "source": "aol.com",
   "sources": [
    {
     "url": "https://www.aol.com/articles/carmakers-taking-billions-tariff-refunds-165523000.html",
     "domain": "aol.com"
    }
   ],
   "region": "미국, 캘리포니아",
   "category": "sanctions",
   "summary": "미국 자동차 제조사들이 과거 납부했던 관세에 대해 대규모 환급을 받는 절차가 진행되면서 북미 시장 내 비용 구조에 변화가 생기고 있습니다.",
   "impact_industries": [
    "automotive",
    "consumer",
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 80,
    "consumer": 40,
    "energy": 10,
    "manufacturing": 50,
    "chemical": 20
   },
   "risk_score": 80,
   "risk_level": "high",
   "prev_score": 80,
   "created_at": "2026-12-30T03:34:15.921204+00:00",
   "insight": {
    "why_it_matters": "관세 정책 및 환급 여부는 완성차 업체의 재무 건전성과 가격 경쟁력에 직결되며 북미 공급망 전략에 영향을 줍니다.",
    "business_impact": "북미 지역에 진출한 완성차 및 부품 협력업체의 비용 절감 또는 현지 시장 경쟁 구도에 변동이 생길 수 있습니다.",
    "recommended_actions": [
     "북미 관세 환급 관련 대상 기업 범위 및 파급 효과 분석",
     "현지 완성차 고객사의 재무 변동에 따른 부품 납품 전략 점검"
    ],
    "confidence": 0.8
   }
  },
  {
   "id": "LIVE-007",
   "lat": -11.8988,
   "lng": 33.5931,
   "title": "가스 유출 사고 및 위조 비료 유통에 따른 공급망 품질 리스크",
   "source": "wthitv.com:443 / nyasatimes.com",
   "sources": [
    {
     "url": "https://www.wthitv.com:443/2026/12/29/charleston-plant-deemed-safe-after-potential-gas-leak/",
     "domain": "wthitv.com:443"
    },
    {
     "url": "https://www.nyasatimes.com/minister-mbilizi-faces-concerns-over-fertiliser-shortages-as-fake-products-spread/",
     "domain": "nyasatimes.com"
    }
   ],
   "region": "미국, 말라위",
   "category": "supply_chain",
   "summary": "미국 내 제조 플랜트의 가스 유출 소동 및 아프리카 지역의 위조 비료 유통 문제 등 기초 소재 및 농업 공급망에서 품질과 안전 문제가 발생했습니다.",
   "impact_industries": [
    "consumer",
    "energy",
    "manufacturing",
    "chemical"
   ],
   "industry_scores": {
    "semiconductor": 10,
    "automotive": 20,
    "consumer": 40,
    "energy": 50,
    "manufacturing": 60,
    "chemical": 80
   },
   "risk_score": 80,
   "risk_level": "high",
   "prev_score": 80,
   "created_at": "2026-12-30T03:34:15.921204+00:00",
   "insight": {
    "why_it_matters": "국지적인 생산 설비 사고나 불량 자재 유통은 글로벌 제조 및 화학 공급망의 품질 신뢰도를 저하시킵니다.",
    "business_impact": "핵심 원부자재의 품질 불량이나 공급 차질이 발생할 경우 완제품 생산 일정에 악영향을 미칩니다.",
    "recommended_actions": [
     "해외 협력업체의 원부자재 품질 검증 절차 강화",
     "핵심 화학 및 제조 소재의 복수 공급선 확보 상태 점검"
    ],
    "confidence": 0.75
   }
  },
  {
   "id": "LIVE-006",
   "lat": 52.5,
   "lng": 5.75,
   "title": "글로벌 금융 및 인프라 부문 랜섬웨어 공격 및 사이버 위협 증가",
   "source": "insight.scmagazineuk.com / wkbw.com / timesofmalta.com",
   "sources": [
    {
     "url": "https://insight.scmagazineuk.com/three-dutch-banks-restrict-online-services-amid-cyber-threats",
     "domain": "insight.scmagazineuk.com"
    },
    {
     "url": "https://www.wkbw.com/news/local-news/northtowns/town-of-clarence-warns-employees-of-potential-data-breach-following-ransomware-attack",
     "domain": "wkbw.com"
    },
    {
     "url": "https://timesofmalta.com/article/bov-strongly-rebuts-ransomware-claim-says-no-customer-accounts.1139219",
     "domain": "timesofmalta.com"
    }
   ],
   "region": "네덜란드, 미국, 몰타",
   "category": "cyber",
   "summary": "유럽 및 미국의 주요 은행, 지자체, 공공 인프라를 타깃으로 한 랜섬웨어 공격과 사이버 위협이 잇따르며 온라인 서비스가 제한되는 등 운영 차질이 발생했습니다.",
   "impact_industries": [
    "consumer",
    "energy",
    "manufacturing"
   ],
   "industry_scores": {
    "semiconductor": 30,
    "automotive": 30,
    "consumer": 40,
    "energy": 40,
    "manufacturing": 40,
    "chemical": 30
   },
   "risk_score": 40,
   "risk_level": "medium",
   "prev_score": 40,
   "created_at": "2026-12-30T03:34:15.921204+00:00",
   "insight": {
    "why_it_matters": "글로벌 파트너사나 해외 지사가 사이버 공격을 받을 경우 공급망 전체의 데이터 가시성이 상실되고 업무가 마비될 수 있습니다.",
    "business_impact": "글로벌 네트워크 및 IT 인프라를 통한 공급망 데이터 연계 시 보안 취약점으로 인한 운영 중단 위험이 존재합니다.",
    "recommended_actions": [
     "해외 법인 및 협력업체와의 IT 연결망 보안 취약점 점검",
     "랜섬웨어 대응 백업 및 비상 대응 체계 재확인"
    ],
    "confidence": 0.8
   }
  }
 ]
};
