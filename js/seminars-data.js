/* =====================================================================
   세미나 공용 데이터 (세미나 목록 배너 + 신청 페이지가 함께 사용)
   - 세미나를 추가/수정하려면 이 파일만 고치면 됩니다.
     · title    : 세미나 제목 (신청 시 구글 시트 탭 이름으로도 사용)
     · status   : "open"(진행 중) | "ended"(종료)
     · date     : 등록/진행 기준일(YYYY-MM-DD). 지난 세미나 최신순 정렬에 사용
     · poster   : 목록 배너용 포스터 이미지
     · summary  : 신청 페이지 상세(요약) 이미지
     · schedule : 일정 (배너 표시)
     · place    : 장소 (배너 표시, 비우면 숨김)
     · fee      : 참가비 (배너 표시, 비우면 숨김)
     · payment  : true 면 신청 폼에 입금 안내(계좌·결제) 표시. false/생략 시 숨김
     · dateHint : 신청일 선택 안내 문구 (생략 시 기본 문구)
     · info     : 신청 페이지 안내 HTML
     · dates    : 신청 폼의 신청일 목록(중복 선택 가능).
                  "문자열" 또는 { label, fee } 형태 — fee를 넣으면 체크박스에 참가비 표시
   ===================================================================== */
window.SEMINARS_DATA = {
  "forum-2027": {
    title: "2027 부동산 대전환기, 생존을 넘어 선점하라",
    titleHtml: "2027 부동산 대전환기,<br>생존을 넘어 선점하라",
    status: "ended",
    date: "2026-11-09",
    poster: "/images/seminar/forum-2027-thumb.webp",
    summary: "/images/seminar/forum-2027.webp",
    schedule: "11월 9일(월) · 16일(월) (오후 3시~6시)",
    place: "호텔 더 디자이너스 리즈강남프리미어 B1F",
    fee: "1부 3만원 · 2부 3만원 (부가세 포함)",
    payment: true,
    dateHint: "(날짜별 1부·2부를 각각 선택할 수 있습니다 · 중복 선택 가능 · 오후 3시~6시)",
    info:
      '<p><b>거시 사이클 예측 기반의 중장기 전망 × 하락·조정기 저가 매수 타이밍 선별법</b></p>' +
      '<p class="info-sub">대한민국 최고 부동산 학자 고종완 원장 × 실전 경매 투자 전문가 김도형 총괄의 3시간 릴레이 마스터클래스</p>' +
      '<h3>1부 · 특강 (1시간 30분) — 2027 부동산 시장 전망 / 고종완 원장</h3>' +
      '<ul>' +
        '<li>글로벌 금리 기조와 시장 흐름 분석</li>' +
        '<li>수도권 핵심지와 유망 권역 전망</li>' +
        '<li>자산가 포트폴리오 전략</li>' +
      '</ul>' +
      '<h3>2부 · 특강 (1시간 30분) — 실전 법원경매 마스터 / 김도형 총괄</h3>' +
      '<ul>' +
        '<li>경매 시장 변화와 최적 매수 기회</li>' +
        '<li>하락·조정기 저가 매수 타이밍 선별법</li>' +
        '<li>실패 없는 핵심 권리분석 및 리스크 검증</li>' +
      '</ul>' +
      '<h3>일정</h3>' +
      '<p>11월 9일(월) · 16일(월) (2회)<br>' +
      '<span class="info-sub">오후 3시~6시 (3시간)</span></p>' +
      '<h3>참가비</h3>' +
      '<p>1부 <b>3만원</b> · 2부 <b>3만원</b> (부가세 포함)</p>' +
      '<h3>참석자 혜택</h3>' +
      '<p>1:1 상담 VIP 상품권 증정 (선착순 5명)</p>' +
      '<h3>오시는 길</h3>' +
      '<p>호텔 더 디자이너스 리즈강남프리미어 B1F [Joie de Vivre]<br>' +
      '<span class="info-sub">서울 강남구 봉은사로 113 · 유료 주차 가능</span></p>' +
      '<img class="info-map" src="/images/seminar/seminar_location.webp" alt="오시는 길 지도" onerror="this.style.display=\'none\'">' +
      '<p><a href="https://map.naver.com/p/search/%ED%98%B8%ED%85%94%20%EB%8D%94%20%EB%94%94%EC%9E%90%EC%9D%B4%EB%84%88%EC%8A%A4%20%EB%A6%AC%EC%A6%88%EA%B0%95%EB%82%A8%ED%94%84%EB%A6%AC%EB%AF%B8%EC%96%B4" target="_blank" rel="noopener">네이버 지도에서 위치 보기 →</a></p>',
    dates: [
      { label: "11월 9일 (월) · 1부", fee: "3만원 (부가세 포함)" },
      { label: "11월 9일 (월) · 2부", fee: "3만원 (부가세 포함)" },
      { label: "11월 16일 (월) · 1부", fee: "3만원 (부가세 포함)" },
      { label: "11월 16일 (월) · 2부", fee: "3만원 (부가세 포함)" }
    ]
  },

  "dubai-forum": {
    title: "두바이 프리미엄 부동산 투자 설명회",
    status: "ended",
    date: "2026-10-27",
    poster: "/images/seminar/dubai-forum-thumb.webp",
    summary: "/images/seminar/dubai-forum.webp",
    schedule: "10월 27일(화) (오후 2시~4시)",
    place: "서울스퀘어 13층 13K 회의실",
    fee: "1만원",
    payment: true,
    dateHint: "(오후 2시~4시)",
    info:
      '<p><b>두바이 프리미엄 부동산 투자 설명회</b></p>' +
      '<p class="info-sub">공동주최 · 한국자산관리원</p>' +
      '<h3>강사</h3>' +
      '<ul>' +
        '<li>고종완 원장 (한국자산관리원)</li>' +
        '<li>진주형 (글로벌 자산 투자 어드바이저 · 해외 부동산 투자 8년 이상 경력)</li>' +
        '<li>백주영 대표 (케이집 공인중개사)</li>' +
      '</ul>' +
      '<h3>일정</h3>' +
      '<p>2026년 10월 27일(화) 오후 2시~4시</p>' +
      '<h3>참가비</h3>' +
      '<p><b>1만원</b></p>' +
      '<h3>오시는 길</h3>' +
      '<p>서울스퀘어 13층 13K 회의실<br>' +
      '<span class="info-sub">서울특별시 중구 한강대로 416</span></p>' +
      '<p><a href="https://map.naver.com/p/search/%EC%84%9C%EC%9A%B8%EC%8A%A4%ED%80%98%EC%96%B4%20%28%EC%84%9C%EC%9A%B8%ED%8A%B9%EB%B3%84%EC%8B%9C%20%EC%A4%91%EA%B5%AC%20%ED%95%9C%EA%B0%95%EB%8C%80%EB%A1%9C%20416%29" target="_blank" rel="noopener">네이버 지도에서 위치 보기 →</a></p>' +
      '<h3>주차 안내</h3>' +
      '<p>투루파킹 서울스퀘어 주차장 1F~3F<br>' +
      '<span class="info-sub">서울시 중구 한강대로 416, 04637</span></p>' +
      '<h3>출입 안내</h3>' +
      '<p>건물 회전 출입문 진입 후, 우측(해초섬 방향) 위워크 전용 엘리베이터(13·14호기)를 타고 13층으로 올라오세요.<br>' +
      '차량으로 오시는 경우, 건물 뒷편에 위치한 건물 주차장(투루파킹)에 주차하시고 13층으로 올라오세요.</p>',
    dates: [
      "10월 27일 (화)"
    ]
  },

  "vip-tax-forum": {
    title: "[KAMP 특강] 8.3 세제개편, 못다한 이야기",
    titleHtml: "[KAMP 특강]<br>8.3 세제개편, 못다한 이야기",
    status: "ended",
    date: "2026-09-28",   // 등록/진행 기준일 (지난 세미나 최신순 정렬에 사용)
    poster: "/images/seminar/taxforum-thumb.webp",
    summary: "/images/seminar/taxforum-detail.webp",
    schedule: "9월 28일(월) (오후 3시~5시)",
    place: "호텔 더 디자이너스 리즈강남프리미어 B1F",
    fee: "1회 3만원 (부가세 포함)",
    payment: true,
    capacity: 20,   // 신청일(회차)별 정원. 마감 시 해당 날짜 선택 불가 (서버 Apps Script와 함께 동작)
    dateHint: "(오후 3시~5시)",
    info:
      '<p><b>변화하는 세법 분석 및 맞춤형 실전 자산 방어 전략</b></p>' +
      '<h3>강사</h3>' +
      '<ul>' +
        '<li>고종완 원장</li>' +
        '<li>김도형 사업총괄</li>' +
        '<li>한국자산관리원 전문위원 (세무전문가)</li>' +
      '</ul>' +
      '<h3>세미나 주제</h3>' +
      '<p>8.3 세제개편에 따른 해법 및 투자전략 제안</p>' +
      '<h3>일정</h3>' +
      '<p>9월 28일(월)<br>' +
      '<span class="info-sub">오후 3시 시작 · 약 2시간 진행 (오후 3시~5시)</span></p>' +
      '<h3>참석자 혜택</h3>' +
      '<ul>' +
        '<li>1:1 맞춤형 상담 서비스 제공</li>' +
        '<li>5명 추첨해 30만원 상당의 한국자산관리원 상품권 증정</li>' +
      '</ul>' +
      '<h3>강의 참가비</h3>' +
      '<p><b>1회 3만원</b> (부가세 포함)</p>' +
      '<h3>모집 인원</h3>' +
      '<p>단 20명 한정 (선착순 마감)</p>' +
      '<p class="info-note">* 고밀도 1:1 상담 품질 유지를 위해 20명 충원 시 조기 마감됩니다.</p>' +
      '<h3>오시는 길</h3>' +
      '<p>한국자산관리원 맞은편<br>' +
      '호텔 더 디자이너스 리즈강남프리미어 B1F [Joie de Vivre]<br>' +
      '<span class="info-sub">강남구 봉은사로 113 · 유료 주차 가능</span></p>' +
      '<img class="info-map" src="/images/seminar/seminar_location.webp" alt="오시는 길 지도" onerror="this.style.display=\'none\'">' +
      '<p><a href="https://map.kakao.com/?q=%ED%98%B8%ED%85%94%20%EB%8D%94%20%EB%94%94%EC%9E%90%EC%9D%B4%EB%84%88%EC%8A%A4%20%EB%A6%AC%EC%A6%88%EA%B0%95%EB%82%A8%ED%94%84%EB%A6%AC%EB%AF%B8%EC%96%B4" target="_blank" rel="noopener">카카오맵에서 위치 보기 →</a></p>' +
      '<h3>신청 및 문의</h3>' +
      '<p>홈페이지에서 바로 신청하실 수 있으며, 고종완과 함께 오픈채팅방에서도 신청 가능합니다.<br>' +
      '<a href="https://open.kakao.com/o/g1mUmyui" target="_blank" rel="noopener">open.kakao.com/o/g1mUmyui</a></p>',
    dates: [
      "9월 28일 (월)"
    ]
  },

  "npl-intro": {
    title: "경매 & NPL 입문과정",
    status: "ended",
    date: "2026-09-21",   // 등록/진행 기준일 (지난 세미나 최신순 정렬에 사용)
    poster: "/images/seminar/seminar-4.webp",
    summary: "/images/seminar/npl-intro-detail.webp",
    schedule: "경매 8/24·8/31 · NPL 9/14·9/21 (오후 6시 30분~8시 30분)",
    place: "호텔 더 디자이너스 리즈강남프리미어 B1F",
    fee: "각 과정 2주 30만원 (부가세 포함) · 할인 별도",
    payment: true,
    dateHint: "(중복 선택 가능 · 매 회차 오후 6시 30분~8시 30분)",
    info:
      '<h3>강의 참가비</h3>' +
      '<ul>' +
        '<li>경매 입문과정 2주 <b>30만원</b> (부가세 포함)</li>' +
        '<li>NPL 입문과정 2주 <b>30만원</b> (부가세 포함)</li>' +
      '</ul>' +
      '<p class="info-note">* 고함방 오픈채팅방 참여자 대상 각 과정 50% 할인 (15만원)<br>' +
      '* 공인중개사 대상 각 과정 80% 할인 (6만원)</p>' +
      '<h3>정원</h3>' +
      '<p>각 20명 (선착순)</p>' +
      '<h3>&ldquo;고종완과 함께&rdquo; 오픈채팅방</h3>' +
      '<p><a href="https://open.kakao.com/o/g1mUmyui" target="_blank" rel="noopener">open.kakao.com/o/g1mUmyui</a></p>' +
      '<h3>오시는 길</h3>' +
      '<p>호텔 더 디자이너스 리즈강남프리미어 B1F [Joie de Vivre]<br>' +
      '<span class="info-sub">강남구 봉은사로 113 · 유료 주차 가능</span></p>' +
      '<img class="info-map" src="/images/seminar/seminar_location.webp" alt="오시는 길 지도" onerror="this.style.display=\'none\'">' +
      '<p><a href="https://map.kakao.com/?q=%ED%98%B8%ED%85%94%20%EB%8D%94%20%EB%94%94%EC%9E%90%EC%9D%B4%EB%84%88%EC%8A%A4%20%EB%A6%AC%EC%A6%88%EA%B0%95%EB%82%A8%ED%94%84%EB%A6%AC%EB%AF%B8%EC%96%B4" target="_blank" rel="noopener">카카오맵에서 위치 보기 →</a></p>',
    dates: [
      "경매 입문 과정 (8/24, 8/31)",
      "NPL 입문 과정 (9/14, 9/21)"
    ]
  }
};
