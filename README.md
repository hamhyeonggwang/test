# AI 기반 웹앱 개발 워크샵

Vercel에 배포하는 팀 워크샵 웹앱입니다.

## Vercel 배포

1. [Vercel](https://vercel.com)에서 **Import** → GitHub 저장소 `hamhyeonggwang/team` 연결
2. **Environment Variables** 추가:

   | 변수 | 설명 |
   |------|------|
   | `ANTHROPIC_API_KEY` | [Anthropic Console](https://console.anthropic.com/) API 키 (AI 기능 필수) |
   | `GAS_URL` | Google Apps Script 웹앱 배포 URL (Sheets 저장, 선택) |

3. Deploy

## Google Sheets 연동 (선택)

1. Google 스프레드시트 생성
2. [script.google.com](https://script.google.com) → 새 프로젝트 → `workshop-gas.js` 내용 붙여넣기
3. **배포 → 웹 앱으로 배포** (실행: 나, 액세스: 모든 사용자)
4. 배포 URL을 Vercel `GAS_URL` 환경 변수에 설정

## 로컬 개발

```bash
npx vercel dev
```

`.env.local` 파일에 환경 변수를 넣으세요 (`.env.example` 참고).

## 구조

- `index.html` — 워크샵 프론트엔드
- `api/chat.js` — Anthropic API 프록시 (API 키 서버 보관)
- `api/save.js` — Google Sheets(GAS) 저장 프록시
- `workshop-gas.js` — Apps Script용 백엔드 (GAS에 배포)
