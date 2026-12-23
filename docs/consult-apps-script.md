# 상담 신청 폼 → Google Sheet 저장 (분야별 탭 분리) 가이드

상담 폼(`consult.html`)이 **상담 분야별로 입력 항목이 달라지도록** 개편되었습니다.
이 가이드의 코드로 교체하면 **상담 분야에 따라 자동으로 해당 분야 탭에 저장**되고,
각 탭에는 **그 분야에 맞는 헤더만** 생깁니다.

- 분야별 탭: `클리닉` · `경매` · `법률세무` · `재건축재개발` · `세미나` · `기타`
- 탭과 헤더는 **스크립트가 자동 생성**합니다(수동으로 열/탭을 만들 필요 없음).
- 교체 전에는 새 항목(경매·법률세무·재건축 등)이 **버려집니다.** 시트 열만 추가해도 소용없습니다 — 저장 로직이 Apps Script에 있기 때문입니다.

## 전송되는 항목 (input name)

**공통**: `name` 이름 · `phone` 연락처 · `category` 상담분야 · `consult_date` 희망날짜 · `consult_time` 희망시간대 · `content` 상담내용 · `source` 유입경로 · `privacy_agreement` 개인정보동의

**클리닉**: `age` · `income` · `purpose`**(복수)** · `house_count` · `property_count` · `asset_size` · `cash_available`

**경매**: `auction_experience` · `auction_property_type`**(복수)** · `auction_region` · `auction_purpose` · `auction_budget` · `auction_loan`

**법률·세무**: `legal_field`**(복수)** · `legal_property_type` · `legal_stage` · `legal_support`

**재건축·재개발**: `rebuild_role` · `rebuild_zone` · `rebuild_property_type` · `rebuild_stage` · `rebuild_purpose`

> 복수 선택 항목(`purpose`, `auction_property_type`, `legal_field`)은 `e.parameters[...]`(배열)로 받아 쉼표로 합쳐 저장합니다.
> ※ 이전의 `consult_method`(상담 방식)는 폼에서 제거되었습니다.

## 업데이트할 `doPost` 코드

상담용 Apps Script 프로젝트에서 **기존 `doPost`를 아래로 교체**하세요. (맨 위 `SLACK_WEBHOOK_URL`은 기존 값을 그대로 두면 됩니다.)

```javascript
var SLACK_WEBHOOK_URL = '기존에_쓰시던_슬랙_웹훅_URL_그대로';
var NOTIFY_EMAIL = 'kamp36524@gmail.com';

// 모든 탭 공통 헤더
var COMMON_HEADERS = ['접수시각','이름','연락처','희망날짜','희망시간대','상담내용','유입경로','개인정보동의'];

// 분야별 탭 구성: 매칭 키워드 / 탭 이름 / 분야 전용 헤더 / 값 추출 함수
var CONFIG = [
  { match: ['클리닉'], tab: '클리닉',
    headers: ['연령대','소득대','상담목적','주택수','보유부동산수','자산규모','투자가능현금'],
    values: function (d, j) { return [d.age||'', d.income||'', j('purpose'), d.house_count||'', d.property_count||'', d.asset_size||'', d.cash_available||'']; } },
  { match: ['경매'], tab: '경매',
    headers: ['경매경험','관심물건유형','관심지역','투자목적','투자가능자금','대출활용'],
    values: function (d, j) { return [d.auction_experience||'', j('auction_property_type'), d.auction_region||'', d.auction_purpose||'', d.auction_budget||'', d.auction_loan||'']; } },
  { match: ['법률','세무'], tab: '법률세무',
    headers: ['세부분야','대상부동산유형','현재단계','희망지원'],
    values: function (d, j) { return [j('legal_field'), d.legal_property_type||'', d.legal_stage||'', d.legal_support||'']; } },
  { match: ['재건축','재개발'], tab: '재건축재개발',
    headers: ['구분','대상구역단지','물건유형','사업단계','상담목적'],
    values: function (d, j) { return [d.rebuild_role||'', d.rebuild_zone||'', d.rebuild_property_type||'', d.rebuild_stage||'', d.rebuild_purpose||'']; } },
  { match: ['세미나'], tab: '세미나', headers: [], values: function () { return []; } }
];
var DEFAULT_CFG = { tab: '기타', headers: [], values: function () { return []; } };

function cfgFor_(category) {
  var c = category || '';
  for (var i = 0; i < CONFIG.length; i++) {
    for (var k = 0; k < CONFIG[i].match.length; k++) {
      if (c.indexOf(CONFIG[i].match[k]) >= 0) return CONFIG[i];
    }
  }
  return DEFAULT_CFG;
}

function sheetFor_(ss, cfg) {
  var sh = ss.getSheetByName(cfg.tab);
  if (!sh) sh = ss.insertSheet(cfg.tab);
  if (sh.getLastRow() === 0) sh.appendRow(COMMON_HEADERS.concat(cfg.headers)); // 탭이 비어있으면 헤더 생성
  return sh;
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    var d = e.parameter || {};
    var ps = e.parameters || {};
    var j = function (k) { return (ps[k] && ps[k].length) ? ps[k].join(', ') : ''; };
    var agree = d.privacy_agreement ? '동의' : '';

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var cfg = cfgFor_(d.category);
    var sh = sheetFor_(ss, cfg);

    var common = [ new Date(), d.name||'', d.phone||'', d.consult_date||'', d.consult_time||'', d.content||'', d.source||'', agree ];
    var extraVals = cfg.values(d, j);
    sh.appendRow(common.concat(extraVals));

    // 분야 전용 항목(값 있는 것만)을 "라벨: 값" 줄로 정리 → 메일/슬랙에 사용
    var details = '';
    for (var i = 0; i < cfg.headers.length; i++) {
      if (extraVals[i]) details += cfg.headers[i] + ': ' + extraVals[i] + '\n';
    }

    var hopeDate = ((d.consult_date||'') + ' ' + (d.consult_time||'')).trim();

    // 알림 메일
    var body =
      '이름: ' + (d.name||'-') + '\n' +
      '연락처: ' + (d.phone||'-') + '\n' +
      '상담 분야: ' + (d.category||'-') + '\n' +
      '희망 일시: ' + (hopeDate||'-') + '\n' +
      (details ? details : '') +
      '유입 경로: ' + (d.source||'-') + '\n' +
      '상담 내용:\n' + (d.content||'-');
    MailApp.sendEmail(NOTIFY_EMAIL, '[상담신청] ' + (d.name||'') + ' / ' + (d.category||''), body);

    notifySlack_(d, details, hopeDate);

    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function notifySlack_(p, details, hopeDate) {
  if (!SLACK_WEBHOOK_URL) return;
  try {
    var now = Utilities.formatDate(new Date(), 'Asia/Seoul', 'yyyy-MM-dd HH:mm');
    var text =
      '*📩 새 상담 신청*\n' +
      '• 이름: ' + (p.name||'-') + '\n' +
      '• 연락처: ' + (p.phone||'-') + '\n' +
      '• 상담 분야: ' + (p.category||'-') + '\n' +
      '• 희망 일시: ' + (hopeDate||'-') + '\n' +
      (details ? details.replace(/^/gm, '• ') : '') +
      '• 상담 내용: ' + (p.content||'-') + '\n' +
      '• 접수 시각: ' + now;
    UrlFetchApp.fetch(SLACK_WEBHOOK_URL, {
      method: 'post', contentType: 'application/json',
      payload: JSON.stringify({ text: text }), muteHttpExceptions: true
    });
  } catch (err) { /* 알림 실패가 접수를 막지 않도록 무시 */ }
}
```

## 배포

코드 교체 후 **배포 → 배포 관리 → 편집(✏️) → 버전: 새 버전 → 배포**. (URL은 그대로 유지되어 홈페이지는 손댈 것 없음)

## 동작 방식 · 주의

- 상담이 접수되면 `category` 값에 따라 **해당 분야 탭**(`클리닉`/`경매`/`법률세무`/`재건축재개발`/`세미나`/`기타`)에 행이 추가됩니다.
- 해당 탭이 없으면 **자동으로 만들고 헤더를 넣습니다.** 수동 준비가 필요 없습니다.
- 각 탭에는 **공통 항목 + 그 분야 전용 항목**만 들어가므로 빈 칸이 없습니다.
- 세미나·기타 탭은 공통 항목(이름·연락처·일정·내용 등)만 저장됩니다.
- 기존에 쓰던 **예전 형식 시트/탭은 그대로 남습니다.** 새 데이터만 분야별 탭으로 쌓입니다. 필요 없으면 그 탭은 두거나 백업 후 삭제하셔도 됩니다.
