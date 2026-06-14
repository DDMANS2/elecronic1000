# 전기기사 실기 YS 단답 정복

전기기사·전기산업기사 실기 단답형 핵심 120문제 암기 카드 (React + Vite).
클릭형 답 공개, 라이트너 간격 반복, 직접 입력(능동 회상), 암기법 밑줄, 진도 자동 저장(localStorage).

## 로컬에서 실행

Node.js 18 이상이 필요합니다.

```bash
npm install
npm run dev      # http://localhost:5173 접속
npm run build    # dist/ 에 배포용 빌드 생성
npm run preview  # 빌드 결과 미리보기
```

---

## GitHub에 올리기 (터미널)

```bash
# 1) 이 폴더에서 git 저장소 초기화
git init
git add .
git commit -m "전기기사 단답 정복 초기 커밋"
git branch -M main

# 2) GitHub에서 빈 저장소를 먼저 만든 뒤(README 없이), 주소를 연결
git remote add origin https://github.com/<깃허브아이디>/<저장소이름>.git

# 3) 푸시
git push -u origin main
```

> `<깃허브아이디>`, `<저장소이름>`은 본인 것으로 바꾸세요.
> 푸시할 때 아이디/비밀번호를 물으면, 비밀번호 대신 GitHub Personal Access Token을 입력합니다.

---

## Vercel로 배포

### 방법 A. Vercel 웹(가장 간단)
1. https://vercel.com 에 GitHub 계정으로 로그인
2. **Add New → Project** → 방금 올린 저장소를 **Import**
3. Framework Preset이 **Vite**로 자동 인식됨 (Build: `npm run build`, Output: `dist`) → 그대로 **Deploy**
4. 잠시 후 `https://<프로젝트>.vercel.app` 주소가 생성됩니다.

### 방법 B. Vercel CLI(터미널)
```bash
npm i -g vercel
vercel          # 처음엔 로그인 + 프로젝트 설정 질문에 엔터로 진행
vercel --prod   # 운영 배포
```

이후 GitHub `main`에 push할 때마다 Vercel이 자동으로 재배포합니다.

---

## 참고
- 진도(박스 단계·복습 일정·통계)는 **브라우저 localStorage**에 저장됩니다. 같은 브라우저에서만 유지되며, 시크릿 모드나 다른 기기에서는 공유되지 않습니다.
- 단답 내용·암기법은 영상(다산에듀 단답형 핵심 120) 기반으로 정리한 것으로, 세부 수치는 원본 PDF와 대조 권장.
