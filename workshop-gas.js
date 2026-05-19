/**
 * AI 기반 웹앱 개발 워크샵 — Google Apps Script 백엔드
 * 
 * 설치 방법:
 * 1. https://script.google.com 에서 새 프로젝트 생성
 * 2. 이 코드를 Code.gs에 붙여넣기
 * 3. [배포 → 웹 앱으로 배포] 선택
 *    - 실행: 나 (본인 계정)
 *    - 액세스: 모든 사용자
 * 4. 배포 URL 복사 → Vercel 환경 변수 GAS_URL에 설정
 * 
 * 시트 구조: 자동 생성 (최초 실행 시)
 */

const SHEET_NAME = 'workshop_results';

// ─── 시트 컬럼 헤더 ───────────────────────────────────────────
const HEADERS = [
  '저장시각',
  '팀명',
  '팀원수',
  '역할',
  '사용자유형',
  '상황맥락',
  '핵심문제',
  'AI서비스정의',
  'MUST기능',
  'SHOULD기능',
  'NICE기능',
  'UserFlow',
  '앱유형',
  'Prompt요약',
  'KPT_Keep',
  'KPT_Problem',
  'KPT_Try'
];

// ─── POST 요청 처리 (웹앱 메인 함수) ──────────────────────────
function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    const sheet = getOrCreateSheet();

    sheet.appendRow([
      formatTimestamp(data.timestamp),
      data.teamName       || '',
      data.teamSize       || '',
      data.roles          || '',
      data.userType       || '',
      data.problemContext || '',
      data.problemStatement || '',
      data.oneliner       || '',
      data.mustFeatures   || '',
      data.shouldFeatures || '',
      data.niceFeatures   || '',
      data.userFlow       || '',
      data.appType        || '',
      data.promptSummary  || '',
      data.kptKeep        || '',
      data.kptProblem     || '',
      data.kptTry         || ''
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok', message: '저장 완료' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch(err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// ─── GET 요청: 저장 확인용 ───────────────────────────────────
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok', message: 'Workshop GAS is running' }))
    .setMimeType(ContentService.MimeType.JSON);
}

// ─── 시트 가져오기 (없으면 생성) ─────────────────────────────
function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
    
    // 헤더 행 설정
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    
    // 헤더 스타일
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setBackground('#1070d4');
    headerRange.setFontColor('#ffffff');
    headerRange.setFontWeight('bold');
    headerRange.setFontSize(11);
    
    // 컬럼 너비 자동 조정
    sheet.setFrozenRows(1);
    sheet.autoResizeColumns(1, HEADERS.length);
    
    // A1 메모 추가
    sheet.getRange('A1').setNote('AI 기반 웹앱 개발 워크샵 결과 자동 수집 시트\n생성일: ' + new Date().toLocaleDateString('ko-KR'));
  }

  return sheet;
}

// ─── 타임스탬프 포맷 ─────────────────────────────────────────
function formatTimestamp(isoStr) {
  try {
    const d = new Date(isoStr);
    return Utilities.formatDate(d, 'Asia/Seoul', 'yyyy-MM-dd HH:mm:ss');
  } catch(e) {
    return new Date().toLocaleString('ko-KR');
  }
}

// ─── 수동 테스트용 함수 (Apps Script 에디터에서 직접 실행 가능) ──
function testSave() {
  const mockData = {
    postData: {
      contents: JSON.stringify({
        timestamp: new Date().toISOString(),
        teamName: '테스트팀',
        teamSize: '4',
        roles: 'PM, Developer',
        userType: '발달 지연 아동',
        problemContext: '가정 치료 훈련',
        problemStatement: '루틴 훈련이 지속되지 않는다',
        oneliner: '발달 지연 아동의 보호자가 가정에서 루틴 훈련을 지속할 수 있도록 돕는 루틴메이트',
        mustFeatures: '루틴 목록 표시 / 체크 기능',
        shouldFeatures: '완료 애니메이션',
        niceFeatures: '보호자 알림',
        userFlow: '홈 화면 → 루틴 목록 → 체크 → 완료',
        appType: '루틴 체크 앱',
        promptSummary: 'React 기반 루틴 체크 앱...',
        kptKeep: 'AI 프롬프트 협업이 효율적',
        kptProblem: '역할 분담이 처음에 불명확',
        kptTry: 'User Flow 먼저 완성 후 개발'
      })
    }
  };

  const result = doPost(mockData);
  Logger.log(result.getContent());
}
