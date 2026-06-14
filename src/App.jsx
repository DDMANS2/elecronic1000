import React, { useState, useMemo, useEffect, useCallback } from "react";

// ────────────────────────────────────────────────────────────────
//  전기기사 · 전기산업기사 단답형 핵심 120 — 암기 카드 v2
//  추가: ① 진도 영구 저장  ② 간격 반복(라이트너 박스)  ③ 직접 입력(능동 회상)
// ────────────────────────────────────────────────────────────────

// c:분류, q:질문, a:답, m:암기법, e:쉬운 풀이, k:검색 키워드
const CARDS = [
  // 1. 변압기
  { c:"변압기", q:"단상 변압기 병렬운전의 4가지 조건은?", a:"① 극성이 같을 것 ② 정격전압(권수비)이 같을 것 ③ %임피던스가 같을 것 ④ 저항과 리액턴스의 비가 같을 것", m:"극정임리", e:"권수비=1차/2차 코일 감은 수의 비(전압비). %임피던스=변압기 내부 임피던스를 정격 기준 %로 나타낸 값. 둘 다 같아야 전류가 한쪽으로 쏠리지 않아요.", k:"변압기 병렬운전 조건" },
  { c:"변압기", q:"변압기 병렬운전 조건이 불일치하면 생기는 현상은?", a:"극성 불일치→큰 순환전류로 소손 / 전압 다름→순환전류로 가열 / %임피던스 다름→부하분담 불균형 / 저항·리액턴스비 다름→위상차·동손 증가", m:"전류가 돌고, 열나고, 못 나눠 먹는다", e:"순환전류=두 변압기 사이를 빙빙 도는 쓸데없는 전류. 동손=코일(구리) 저항에서 생기는 열 손실.", k:"변압기 순환전류 부하분담" },
  { c:"변압기", q:"몰드 변압기의 장점은?", a:"자기소화성, 코로나·임펄스 강도 높음, 소형·경량, 내구·내진, 보수 용이, 소음 적음", m:"자꼬(코) 손해보죠", e:"몰드 변압기=코일을 에폭시 수지로 통째로 굳힌 변압기. 자기소화=불이 붙어도 스스로 꺼짐. 임펄스=벼락 같은 순간 충격전압.", k:"몰드 변압기" },
  { c:"변압기", q:"몰드 변압기의 단점은?", a:"① 고가 ② 서지 대책 필요 ③ 운전 중 코일 표면 접촉 위험", m:"가서 접(해보세요)", e:"서지=순간적으로 확 솟구치는 이상전압. 표면이 노출돼 있어 운전 중 만지면 위험.", k:"몰드 변압기 단점" },
  { c:"변압기", q:"몰드 변압기 열화 원인 4가지는?", a:"열적 열화, 전계 열화, 응력 열화, 환경 열화", m:"열전응환", e:"열화=오래 써서 절연 성능이 점점 나빠지는 것. 전계=전기장. 응력=잡아당기거나 누르는 기계적 힘.", k:"변압기 절연 열화 원인" },
  { c:"변압기", q:"H종 건식 변압기의 장점은?", a:"소형·경량, 절연 신뢰성 높음, 난연·자기소화, 유지보수 용이", m:"소절 난유", e:"건식 변압기=기름(절연유)을 안 쓰는 변압기. 난연=불에 잘 안 탐. H종=절연 내열 등급(180℃).", k:"건식 변압기" },
  { c:"변압기", q:"아몰퍼스 변압기의 장점은?", a:"철손·여자전류가 작음, 구조적 결함이 적음, 판 두께가 얇음", m:"철구판", e:"아몰퍼스=원자 배열이 불규칙한 비정질 금속. 철손=철심 손실. 여자전류=변압기를 동작시키는 기본 전류.", k:"아몰퍼스 변압기" },
  { c:"변압기", q:"아몰퍼스 변압기의 단점은?", a:"포화 자속밀도가 낮음, 점적률이 나쁨, 압축 응력 시 특성 저하", m:"포점압", e:"포화 자속밀도=철심이 더 못 담는 한계. 점적률=정해진 공간에 철심이 들어찬 비율(빽빽함).", k:"아몰퍼스 변압기 단점" },
  { c:"변압기", q:"델타-델타(Δ-Δ) 결선의 장점은?", a:"제3고조파를 순환시켜 외부로 안 나옴, 1대 고장 시 V결선 가능, 대전류에 적합", m:"고V대 (고려대)", e:"고조파=정현파에 섞이는 찌꺼기 파형. Δ 안에서 제3고조파가 빙빙 돌아 밖으로 안 샘. V결선=2대만으로 임시 운전.", k:"델타결선 장점 V결선" },
  { c:"변압기", q:"단권 변압기의 장점·단점·용도는?", a:"장점: 동량 절감·효율 양호·전압변동률 작음 / 단점: 이상전압 위험·단락전류 큼 / 용도: 승강압·초고압용", m:"장점 동효전 / 단점 이단", e:"단권 변압기=1·2차가 코일 하나를 공유. 동량=구리량. 전압변동률=부하에 따라 전압이 변하는 정도(작을수록 좋음).", k:"단권 변압기" },
  // 2. 수변전·감시제어
  { c:"수변전", q:"수변전 설비 설계 시 검토할 사항은?", a:"필요전력, 수전전압·방식, 주회로 결선, 감시·제어 방법, 설비 형식, 변전실 위치·면적", m:"필수 주감 설변", e:"수변전 설비=외부 고압을 받아(수전) 건물용 전압으로 바꾸는(변전) 설비 묶음.", k:"수변전 설비 설계" },
  { c:"수변전", q:"수변전 설비 에너지 절감 방안은?", a:"고효율 변압기 사용, 변압기 운전 대수 제어, 콘덴서로 역률 개선, 최대수요전력 제어", m:"고대콘최", e:"최대수요전력 제어=피크(가장 많이 쓰는 순간) 사용량을 눌러 기본요금을 줄임.", k:"수변전 에너지 절감" },
  { c:"수변전", q:"감시제어기기 구성 요소 4가지는?", a:"감시, 제어, 계측, 기록", m:"감제계기", e:"계측=값을 측정, 기록=그 값을 남겨 둠.", k:"감시제어 시스템 구성" },
  { c:"수변전", q:"변전설비 기본계획 시 고려 사항은?", a:"안전성, 신뢰성, 경제성 + 주변환경, 조작성, 보수점검", m:"안신경 주조보", e:"안전·신뢰·경제성 3요소는 거의 모든 설비 계획의 기본이라 꼭 외워두세요.", k:"변전설비 기본계획" },
  // 3. 계기·개폐기
  { c:"계기·개폐기", q:"MOF(계기용 변성기)의 역할은?", a:"PT와 CT를 한 함에 넣어 고전압·대전류를 저전압·소전류로 바꿔 전력량계에 공급(전력 측정)", m:"PT+CT → 저전압·소전류 → 전력량계", e:"PT=전압을 낮춰 재는 변압기, CT=전류를 낮춰 재는 변압기. MOF=둘을 합친 계량용 장치.", k:"MOF 계기용 변성기" },
  { c:"계기·개폐기", q:"PT 2차측을 접지하는 이유는?", a:"절연 파괴로 고압이 혼촉됐을 때 2차측 전위 상승을 방지하기 위해", m:"혼전방", e:"혼촉=고압선과 저압선이 잘못 맞닿음. 접지하면 고압이 넘어와도 2차측 전압이 위험하게 치솟지 않음.", k:"PT 2차측 접지" },
  { c:"계기·개폐기", q:"CT 2차측을 개방(개로)하면 어떻게 되나?", a:"1차 부하전류가 전부 여자전류가 되어 2차측에 고전압이 유기 → 절연 파괴 위험", m:"CT는 2차를 열면 전압이 뻥! 튄다", e:"CT는 운전 중 2차쪽을 절대 열면 안 됨. 닫혀 있어야 정상, 열면 위험한 고전압 발생(점검 시 단락시켜 둠).", k:"CT 2차측 개방 고전압" },
  { c:"계기·개폐기", q:"단로기(DS)의 용도는?", a:"무부하 상태에서 회로 변경·개폐·점검 시 전로를 확실하게 분리하는 데 사용", m:"무분 (무부하 분리)", e:"단로기=전류가 안 흐를 때만 여닫는 '눈에 보이는 칼날 스위치'. 차단 능력은 없음.", k:"단로기 DS 용도" },
  { c:"계기·개폐기", q:"차단기와 단로기의 가장 큰 차이는?", a:"차단기: 부하·고장전류를 차단하는 능력 있음 / 단로기: 무부하 전로 분리만 가능, 차단 기능 없음", m:"차단기=끊는다 / 단로기=길만 벌린다", e:"차단기는 사고 전류가 흘러도 끊어 보호. 단로기는 회로를 분리만 함.", k:"차단기 단로기 차이" },
  { c:"계기·개폐기", q:"SF6 가스의 특성은?", a:"절연성 우수, 소호 능력 큼, 공기보다 절연내력 큼, 무독·무취·불연성", m:"절소공 무무불", e:"소호=아크(불꽃)를 꺼주는 것. SF6는 끊을 때 불꽃을 잘 끄고 절연도 좋음(단, 온실가스).", k:"SF6 가스 특성" },
  // 4. 전선·배선
  { c:"전선·배선", q:"전선 굵기 선정의 3요소는?", a:"허용전류, 전압강하, 기계적 강도", m:"허전기", e:"허용전류=전선이 견디는 전류, 전압강하=선을 지나며 떨어지는 전압, 기계적 강도=얼마나 튼튼한가.", k:"전선 굵기 선정 3요소" },
  { c:"전선·배선", q:"케이블 트리 현상과 종류는?", a:"고체 절연체 속 나뭇가지 모양 방전 흔적으로 절연이 열화되는 현상 / 종류: 수트리·전기트리·화학트리", m:"종류 수전화", e:"트리(tree)=절연체 안에 나뭇가지처럼 번지는 미세 손상. 물·전기·화학 자극으로 생김.", k:"케이블 트리 현상" },
  { c:"전선·배선", q:"수용별 예상 부하(콘센트/소형전등/대형전등)는?", a:"콘센트 150, 소형전등 150, 대형전등 300 [VA]", m:"작은 건 150, 큰 건 300", e:"VA=피상전력(겉보기 전력) 단위. 설계 시 쓰는 표준 예상값.", k:"부하밀도 콘센트 전등 VA" },
  { c:"전선·배선", q:"점멸기와 전자접촉기의 용도는?", a:"점멸기: 전등을 켰다 껐다(점멸) / 전자접촉기: 개폐 빈도 높은 부하(모터 등)를 개폐", m:"점(등)전(자접촉기)", e:"점멸기=벽 스위치. 전자접촉기=전자석으로 큰 부하를 자주 여닫는 자동 스위치(MC).", k:"점멸기 전자접촉기" },
  { c:"전선·배선", q:"버스덕트의 종류는?", a:"피더, 익스팬션, 탭, 트랜스포지션, 플러그인", m:"피익탭트플", e:"버스덕트=큰 전류를 보내는 금속 통로. 피더=급전, 익스팬션=신축, 탭=분기, 트랜스포지션=위치변경, 플러그인=꽂는 식.", k:"버스덕트 종류" },
  { c:"전선·배선", q:"플로어덕트의 용도는?", a:"바닥에 설치하는 전력·통신선 관로(사무실·백화점·실험실 바닥 배선용)", m:"바닥에 전선 길을 만든다", e:"플로어덕트=바닥 속에 묻어 콘센트·통신선을 끌어오는 통로.", k:"플로어덕트" },
  { c:"전선·배선", q:"금속덕트의 전선 단면적 제한은?", a:"전선 피복 포함 단면적 합계가 덕트 내부 단면적의 20% 이하", m:"금덕 20", e:"덕트를 가득 채우면 열이 안 빠지니 전선 면적을 20%까지만 허용.", k:"금속덕트 전선 단면적 20%" },
  { c:"전선·배선", q:"옥내 조건과 무관하게 적용 가능한 배선 방법은?", a:"금속관, 비닐피복 2종 가요전선관, 케이블, 케이블트레이", m:"금비케트", e:"가요전선관=구부러지는 주름관. 어떤 옥내 환경이든 쓸 수 있는 범용 배선들.", k:"옥내배선 방법 종류" },
  { c:"전선·배선", q:"정크션 박스와 풀 박스의 용도는?", a:"정크션 박스: 전선 접속부 보호 / 풀 박스: 전선 통과·인입·인출", m:"정크션=접속, 풀박스=당김", e:"정크션(junction)=만남/접속. 풀(pull)=당겨 넣고 빼는 곳.", k:"정크션박스 풀박스" },
  { c:"전선·배선", q:"간선과 분기회로의 의미는?", a:"간선: 인입구~분기 과전류차단기까지의 전원측 / 분기회로: 간선에서 부하까지", m:"간선=전원측, 분기=부하측", e:"간선=고속도로(큰 길), 분기회로=골목길(작은 길)이라 생각하면 쉬워요.", k:"간선 분기회로" },
  // 5. 전동기
  { c:"전동기", q:"MCC 구성 대표 3가지는?", a:"차단 장치, 기동 장치, 제어·보호 장치", m:"차기제보", e:"MCC=Motor Control Center, 여러 모터를 한곳에서 켜고 끄고 보호하는 제어반.", k:"MCC 모터 컨트롤 센터" },
  { c:"전동기", q:"전동기 과부하 보호 장치는?", a:"전동기용 퓨즈, 전동기 보호용 배선차단기, 열동계전기, 유도형 계전기", m:"퓨배열유", e:"과부하=정격보다 많은 전류가 오래 흐름. 열동계전기=열로 부풀어 끊는 보호장치.", k:"전동기 과부하 보호장치" },
  { c:"전동기", q:"전동기 과전류 보호장치를 생략할 수 있는 조건은?", a:"0.2kW 이하, 상시 감시 상태, 손상 우려 없음, 단상 전원측 차단기 16A 이하", m:"영(0.2)감 손단", e:"작거나(0.2kW↓), 늘 지켜보거나, 망가질 걱정 없거나, 작은 단상이면 보호장치를 빼도 됨.", k:"전동기 과전류 보호 생략" },
  { c:"전동기", q:"삼상 전동기 보호의 종류는?", a:"결상, 역상, 단락, 지락, 회전자 구속 보호", m:"결역 단지구", e:"결상=세 선 중 하나 빠짐. 역상=상 순서 반대. 지락=땅으로 새는 사고. 회전자 구속=축이 안 돌고 멈춤.", k:"삼상 전동기 보호" },
  { c:"전동기", q:"농형 유도전동기의 기동법은?", a:"전전압(직입) 기동, Y-Δ 기동(5~15kW), 리액터 기동, 기동보상기법", m:"전화(Y-Δ)리보", e:"기동=처음 돌릴 때. 시작 전류가 너무 크니 전압을 낮춰 부드럽게 출발시키는 방법들.", k:"농형 유도전동기 기동법" },
  { c:"전동기", q:"기기 수명과 경제성을 고려한 기동 방식은?", a:"기동보상기법", m:"보상기가 보상한다", e:"기동용 변압기(보상기)로 전압을 단계별로 낮춰 출발 → 모터에 무리가 적고 경제적.", k:"기동보상기법" },
  { c:"전동기", q:"리액터 기동이란?", a:"기동 시 전동기에 직렬 리액터를 넣어 전압을 감압해 기동하는 방법", m:"직리감 (직렬 리액터 감압)", e:"리액터=전류 변화를 방해하는 코일. 직렬로 끼우면 전압이 떨어져 시작 전류↓. '직렬'이 꼭 들어가야 함!", k:"리액터 기동" },
  { c:"전동기", q:"농형 유도전동기 속도 제어 방법은?", a:"극수 변환, 주파수 변환, 전원전압 제어", m:"극주전 (Ns=120f/P)", e:"동기속도 Ns=120·f/P. 극수(P)·주파수(f)를 바꾸면 속도가 바뀌고, 전압으로 미세 조절.", k:"유도전동기 속도제어" },
  { c:"전동기", q:"역상 제동이란?", a:"1차 권선 3단자 중 임의의 두 단자 접속을 바꿔 역방향 토크로 급제동하는 방법", m:"두 선을 바꿔 반대로 잡아 세운다", e:"달리는 차에 후진 기어를 넣어 급히 멈추는 것과 비슷. 빠르지만 거친 제동법.", k:"역상 제동 플러깅" },
  { c:"전동기", q:"농형 삼상 유도전동기의 불기동 원인은?", a:"1선 단선, 전압강하, 기동기 고장, 오결선, 공극 불균등, 권선 단선·소손, 회전자 접속 불량", m:"단전기오 / 공권회", e:"불기동=출발 안 함. 앞 4개는 외부(전원·결선) 문제, 뒤는 모터 내부 기계적 문제.", k:"유도전동기 불기동 원인" },
  // 6. 송전
  { c:"송전", q:"연가의 효과는?", a:"선로정수 평형, 유도장애 경감, 직렬공진 이상전압 방지, 상별 전압강하 동일", m:"정유 공전", e:"연가=긴 송전선을 3구간으로 나눠 세 상의 위치를 돌려가며 바꿈. 세 선의 조건을 골고루 맞춤.", k:"연가 transposition 효과" },
  { c:"송전", q:"코로나의 장애는?", a:"코로나(전력) 손실, 통신선 유도장애, 코로나 잡음, 전선 부식", m:"손유 잡부", e:"코로나=전선 주변 공기가 강한 전압에 부분 방전하며 '치직' 빛·소리를 냄. 손실·잡음·부식을 일으킴.", k:"코로나 현상 장애" },
  { c:"송전", q:"코로나 방지 대책은?", a:"복도체 사용, 굵은 전선 사용, 가선 금구류 개선", m:"복금 (+굵은 전선)", e:"전선을 굵게/여러 가닥으로 하면 표면 전위가 낮아져 코로나가 덜 생김. 금구류=전선을 잡아주는 쇠붙이.", k:"코로나 방지대책 복도체" },
  { c:"송전", q:"복도체 방식의 장점은?", a:"송전용량 증대, 코로나손실 감소, 안정도 증대, 인덕턴스(L) 감소, 정전용량(C) 증가", m:"송코한 L↓C↑", e:"복도체=한 상을 여러 가닥으로 묶음. L↓이 큰 이득이라 종합적으로 유리. C 증가만 약간 단점.", k:"복도체 장점" },
  { c:"송전", q:"복도체 방식의 단점은?", a:"건설비 증가, 꼬임·충돌 염려, 소도체 흡인력, 페란티 현상", m:"건고흡페", e:"흡인력=가는 도체끼리 서로 끌어당김. 페란티 현상=경부하 때 정전용량 때문에 수전단 전압이 송전단보다 높아짐.", k:"복도체 단점 페란티" },
  // 7. 배전
  { c:"배전", q:"3kV를 6kV로 승압했을 때의 효과(장점)는?", a:"전력손실 75% 경감, 전압강하율·변동률 75% 경감, 공급전력 4배 증가", m:"손강공", e:"전압 2배↑ → 같은 전력에 전류는 절반 → 손실은 1/4(=75%↓). 공급 가능 전력은 4배.", k:"송전전압 승압 효과" },
  { c:"배전", q:"배전선 전압 조정 방법은?", a:"자동전압조정기, 고정승압기, 직렬콘덴서, 병렬콘덴서", m:"자고 직병", e:"전압이 너무 떨어지면 승압기나 콘덴서로 끌어올려 적정 전압 유지.", k:"배전선 전압조정" },
  { c:"배전", q:"직렬콘덴서의 사용 목적은?", a:"선로의 유도성 리액턴스 보상, 전압강하 감소, 안정도 증대", m:"리전안", e:"선로의 유도성 리액턴스(전압을 떨어뜨리는 성분)를 콘덴서로 상쇄 → 전압강하↓.", k:"직렬콘덴서 목적" },
  { c:"배전", q:"플리커의 전원측 대책은?", a:"전용 계통으로 공급, 공급전압 승압, 단락용량 큰 계통에서 공급", m:"전승단", e:"플리커=전압이 출렁여 조명이 깜빡임. 튼튼한(단락용량 큰) 계통에서 따로 받으면 덜 흔들림.", k:"플리커 전원측 대책" },
  { c:"배전", q:"단락용량을 경감할 수 있는 대책은?", a:"고임피던스 기기 채용, 한류 리액터 설치, 계통 분할", m:"고한계", e:"단락용량=사고(단락) 때 흐를 수 있는 전류 크기. 임피던스를 키우거나 계통을 나눠 사고 전류↓.", k:"단락용량 경감 한류리액터" },
  // 8. 접지
  { c:"접지", q:"대지전압의 정의는?", a:"접지식: 전선과 대지 사이 전압 / 비접지식: 전선과 임의의 다른 전선 사이 전압", m:"접지=전선↔땅, 비접지=전선↔전선", e:"중성점을 땅에 연결했는지(접지식) 아닌지(비접지식)에 따라 기준이 달라짐.", k:"대지전압 정의" },
  { c:"접지", q:"접지의 목적은?", a:"감전 방지, 기기 손상 방지, 보호계전기의 확실한 동작, 이상전압 억제", m:"감기보이", e:"접지=금속 외함을 땅과 연결해 새는 전류를 땅으로 흘려보내 사람·기기를 보호.", k:"접지 목적" },
  { c:"접지", q:"계통접지와 기기접지의 목적 차이는?", a:"계통접지: 고·저압 혼촉 시 감전·화재 방지 / 기기접지: 누전 기기 접촉 시 감전 방지", m:"계혼 기누", e:"계통접지=전력 계통(중성점)을 땅에 연결. 기기접지=장치 외함을 땅에 연결.", k:"계통접지 기기접지" },
  { c:"접지", q:"공통접지의 장점은?", a:"합성저항 저감, 신뢰도 향상, 접지극 수량 감소, 계통 단순화, 구조물 접지전극 효과", m:"저신 수단구", e:"공통접지=여러 접지를 하나로 묶음. 묶으면 전체 저항↓, 시공 단순.", k:"공통접지 장점" },
  { c:"접지", q:"공통접지의 단점은?", a:"이상전압 시 유기전압 커짐, 사고 파급, 노이즈 발생, 독립접지 효과 감소", m:"유파노독", e:"하나로 묶여 있어 한쪽 사고나 잡음이 다른 곳까지 번질 수 있음.", k:"공통접지 단점" },
  { c:"접지", q:"단독접지 이격거리를 결정하는 요인은?", a:"접지전류 최댓값, 전위상승 허용값, 대지 저항률", m:"전전대", e:"이격거리=접지극끼리 떨어뜨릴 간격. 흐르는 전류·허용 전위·땅의 저항에 따라 정함.", k:"단독접지 이격거리" },
  { c:"접지", q:"접지저항을 저감하는 방법은?", a:"접지극 길이 증가, 병렬 접속, 심타공법, 저감제 사용, 매설 깊이 증가", m:"길병 심저깊", e:"접지봉을 길게/여러 개로/깊게 박고, 주변 흙 저항을 낮추는 저감제를 넣으면 저항↓.", k:"접지저항 저감방법" },
  { c:"접지", q:"접지 저감제의 구비 조건은?", a:"안전성, 양도체, 지속성, 전극 부식 없음, 작업성", m:"안양지부작", e:"저감제=접지극 주변에 넣어 땅 저항을 낮추는 물질. 안전·전도성·지속성·무부식·시공성이 필요.", k:"접지 저감제 조건" },
  { c:"접지", q:"대지저항률을 측정하는 방법은?", a:"4개의 탐침을 쓰는 웨너(원어)의 4전극법", m:"웨너 4전극법", e:"탐침 4개를 일정 간격으로 땅에 꽂아 흙의 저항률을 재는 표준 방법.", k:"웨너 4전극법 대지저항률" },
  { c:"접지", q:"자가용 설비의 주요 검사 항목은?", a:"절연저항, 접지저항, 절연내력, 계전기 동작, 외관, 계측장치, 절연유 내압·산가", m:"절접(네 개) 외계", e:"절연내력=절연이 견디는 전압. 산가=절연유가 산화돼 변질된 정도(클수록 나쁨).", k:"자가용 전기설비 점검" },
  // 9. 조명
  { c:"조명", q:"광속·광도·조도·휘도의 의미는?", a:"광속=빛의 양(lm) / 광도=방향별 광속(cd) / 조도=면적당 입사 광속(lx) / 휘도=보이는 밝기(cd/m²)", m:"속(양)·도(방향)·조(면적)·휘(보임)", e:"광속=전체 빛의 양, 광도=한 방향 세기, 조도=바닥이 받는 밝기, 휘도=눈에 보이는 반짝임.", k:"광속 광도 조도 휘도" },
  { c:"조명", q:"전등효율과 발광효율의 차이는?", a:"전등효율: 입력 전력 대비 광속 / 발광효율: 방사속 대비 광속", m:"전등=전력 대비, 발광=방사속 대비", e:"방사속=램프가 내는 전체 복사에너지. 발광효율은 그중 '눈에 보이는 빛'의 비율.", k:"전등효율 발광효율" },
  { c:"조명", q:"색온도와 연색성의 차이는?", a:"색온도: 흑체온도로 나타낸 광색(붉은색=저온, 흰·파란색=고온) / 연색성: 조명에 따른 색 보임 특성", m:"색온도=흑체, 연색성=보임", e:"색온도=빛의 색감(K). 연색성=그 빛 아래에서 사물 색이 얼마나 자연스럽게 보이는지(Ra).", k:"색온도 연색성" },
  { c:"조명", q:"감광보상률의 의미는?", a:"노화·오손·효율 저하에 따른 광속 감소를 예상해 미리 두는 여유율", m:"노효 여유", e:"오손=때가 끼어 더러워짐. 시간이 지나 어두워질 걸 미리 감안해 처음에 더 밝게 설계하는 보정값.", k:"감광보상률" },
  { c:"조명", q:"조명 설계의 에너지 절약 대책은?", a:"고효율 등기구, 저휘도 반사갓, 격등 제어, TAL(태스크·앰비언트) 병용, 감지기·카드키, 조광 제어, 고용률", m:"고저격티 감조역", e:"격등 제어=한 줄씩 띄어 끄기. TAL=전체는 약하게, 작업면만 밝게. 조광=밝기 단계 조절.", k:"조명 에너지 절약" },
  { c:"조명", q:"도로조명의 성능 고려 사항은?", a:"노면 휘도, 균제도, 눈부심 방지, 경관과의 조화, 광원색·연색성, 연직면 조도", m:"휘균 눈경 색연", e:"균제도=밝기가 고른 정도. 연직면 조도=수직면(보행자 얼굴 등)이 받는 밝기.", k:"도로조명 성능" },
  { c:"조명", q:"눈부심(글레어)의 원인은?", a:"고휘도 광원·반사면, 순응 결핍, 광속 과다, 고휘도 대비, 장시간 주시", m:"고순광 대주", e:"순응 결핍=눈이 밝기 변화에 적응 못 함. 대비=밝고 어두움 차이가 클 때 더 눈부심.", k:"눈부심 글레어 원인" },
  { c:"조명", q:"조도 저하의 주요 이유는?", a:"램프 광속·효율 저하, 등기구 오염, 벽·천장 오염", m:"램 등벽", e:"램프 자체가 약해지거나 기구·벽이 더러워져 빛 반사가 줄면 바닥 밝기↓.", k:"조도 저하 원인" },
  { c:"조명", q:"백열전구의 장점은?", a:"역률 양호, 연색성 우수, 안정기 불필요(직접 점등), 기동 시간 짧음, 점등 구조 간단, 가격 저렴", m:"역연 직기간저", e:"안정기=형광등·LED를 켜는 데 필요한 부품. 백열전구는 이게 없어 바로 켜지고 구조 단순.", k:"백열전구 장점" },
  { c:"조명", q:"조명에서 플리커란?", a:"전압 동요 등으로 조명등이 깜빡이거나 영상이 일그러지는 현상", m:"플리커=깜빡임", e:"플리커(flicker)=깜빡임. 전압이 출렁이면 빛도 함께 떨려 보임.", k:"조명 플리커" },
  // 10. 예비전원·발전기
  { c:"예비전원", q:"예비전원 발전기 가까운 곳에 시설할 것은?", a:"개폐기, 과전류 차단기, 전압계, 전류계", m:"개과 전전", e:"발전기 옆에 여닫는 스위치·보호장치·전압/전류 계기를 둬서 운전과 보호를 함.", k:"예비전원 발전기 시설" },
  { c:"예비전원", q:"상용전원과 예비전원 사이에 필요한 장치는?", a:"전기적 또는 기계적 인터록, 전환 개폐기", m:"인터록 + 전환", e:"인터록=둘이 동시에 들어오지 못하게 막는 잠금장치. 한 번에 한 전원만 받게 함(병렬 방지).", k:"인터록 전환개폐기 ATS" },
  { c:"예비전원", q:"발전기실 위치 선정 시 고려할 사항은?", a:"건물 기초와 독립, 보수점검 공간·층고 적절, 급배기 시스템 양호, 소음·진동 영향 적음", m:"독보 급소", e:"급배기=공기를 넣고 빼는 환기. 발전기는 열·소음·진동이 크니 환기·방진·점검 공간이 중요.", k:"발전기실 위치 선정" },
  // 11. 축전지
  { c:"축전지", q:"알칼리 축전지의 장점은?", a:"수명 길음, 진동·충격에 강함, 충방전 특성 양호, 전압변동 작음, 온도 범위 넓음", m:"수진 충전온", e:"축전지=충전해 두고 정전 때 쓰는 배터리. 알칼리식은 튼튼하고 오래 가는 게 장점.", k:"알칼리 축전지 장점" },
  { c:"축전지", q:"알칼리 축전지의 단점은?", a:"셀당 공칭전압이 낮음, 가격이 비쌈", m:"전(압) 가(격)", e:"공칭전압=한 셀이 내는 기준 전압. 알칼리는 셀당 전압이 낮아 더 많이 직렬로 연결해야 하고 값도 비쌈.", k:"알칼리 축전지 단점" },
  { c:"축전지", q:"보수율의 의미는?", a:"사용연수 경과·조건 변동에 따른 축전지 용량 변화를 보정하는 값", m:"연조 용량보정", e:"오래 쓰면 용량이 줄어드니 설계 때 미리 곱해주는 여유 보정계수(보통 0.8).", k:"축전지 보수율" },
  { c:"축전지", q:"설페이션 현상이란?", a:"방전 상태로 장기 방치되어 극판의 황산납이 회백색으로 굳는 현상 → 내부저항 증가, 용량·수명 감소", m:"방치→회백색→저항↑·감소", e:"설페이션=방전된 채 두면 극판에 딱딱한 황산납 결정이 껴 배터리가 망가짐.", k:"설페이션 현상" },
  { c:"축전지", q:"전셀 전압 불균형·비중 낮음의 원인은?", a:"충전 부족 상태가 장기간 방치되었을 때", m:"오래 굶은(충전부족) 전지", e:"비중=전해액의 진하기(충전 상태 지표). 충전이 부족하면 셀마다 전압이 들쭉날쭉, 비중도 낮아짐.", k:"축전지 비중 저하 원인" },
  { c:"축전지", q:"연축전지와 알칼리 축전지 1셀의 기전력은?", a:"연축전지 2.05~2.08V, 알칼리 축전지 1.32V", m:"연 2.0 / 알 1.3", e:"기전력=한 셀이 만드는 전압. 연축전지(납)는 약 2V, 알칼리는 약 1.3V.", k:"축전지 셀 기전력" },
  { c:"축전지", q:"축전지 설비의 주요 부분은?", a:"축전지, 충전장치, 보안장치, 제어장치", m:"축충 보제", e:"배터리 본체 + 충전기 + 안전장치 + 전압을 다스리는 제어장치로 구성.", k:"축전지 설비 구성" },
  // 12. 역률·콘덴서
  { c:"역률·콘덴서", q:"역률 개선의 원리는?", a:"유도성 부하에 병렬 콘덴서를 설치해 진상전류를 흘려 무효전력을 감소시킴", m:"병진무", e:"역률=실제 일하는 전력의 비율. 모터(유도성)는 역률이 나쁜데, 콘덴서가 반대 성분을 보태 무효전력을 상쇄.", k:"역률 개선 원리 콘덴서" },
  { c:"역률·콘덴서", q:"역률 저하 시 수용가의 손해는?", a:"전력손실 증가, 전기요금 증가, 전압강하 증가, 설비 여유 감소", m:"손강(증가)·여유(감소)", e:"역률이 나쁘면 같은 일에 전류가 더 흘러 손실·요금·전압강하↑, 설비 여유↓.", k:"역률 저하 손해" },
  { c:"역률·콘덴서", q:"콘덴서 용량의 상한은?", a:"부하의 지상 무효분보다 크지 않아야 함", m:"지무(분) 상한", e:"콘덴서를 너무 키우면 진상(앞선) 전류가 과해져 역효과. 부하의 뒤처진 무효분까지만 보상.", k:"콘덴서 용량 상한 과보상" },
  { c:"역률·콘덴서", q:"경부하·과보상 시의 결점은?", a:"앞선 역률 손실, 모선 전압 상승, 설비 여력 감소·과부하, 고조파 확대, 계전기 오동작", m:"(앞선역률) 모설고개", e:"과보상=콘덴서를 필요 이상 넣음. 가벼운 부하 때 전압이 솟고 계전기가 잘못 동작할 수 있음.", k:"콘덴서 과보상 결점" },
  { c:"역률·콘덴서", q:"전동기 개별 콘덴서의 자기여자 원인·현상은?", a:"원인: 콘덴서 전류가 전동기 무부하 전류보다 클 때 / 현상: 단자전압이 일시적으로 정격을 초과", m:"콘무 → 전초", e:"자기여자=전원을 끊어도 콘덴서·모터끼리 스스로 전압을 키움. 단자전압이 위험하게 치솟음.", k:"전동기 자기여자 콘덴서" },
  { c:"역률·콘덴서", q:"개별 콘덴서 설치의 장단점은?", a:"장점: 전력손실 경감 큼 / 단점: 설치·유지보수 비용 증가", m:"손감 / 비증", e:"부하마다 콘덴서를 붙이면 손실은 가장 많이 줄지만, 개수가 많아 돈이 듦.", k:"개별 콘덴서 장단점" },
  { c:"역률·콘덴서", q:"고조파 증대 시 콘덴서 회로에 설치할 것은?", a:"직렬 리액터", m:"콘덴서엔 직렬 리액터", e:"콘덴서는 고조파를 끌어당겨 과열될 수 있어, 직렬 리액터를 짝지어 고조파를 막음.", k:"직렬리액터 콘덴서 고조파" },
  { c:"역률·콘덴서", q:"전력 콘덴서 자동제어 요소는?", a:"무효전력, 전압, 역률, 전류, 시간", m:"무전역 전시", e:"이 다섯 값을 보고 콘덴서를 자동으로 넣고 빼며 역률을 맞춤.", k:"콘덴서 자동제어 요소" },
  { c:"역률·콘덴서", q:"콘덴서 설비의 주요 사고 원인은?", a:"모선 단락·지락, 소체 파괴·층간절연 파괴, 배선 단락", m:"모소배", e:"소체=콘덴서 내부 단위 소자. 층간절연=내부 층 사이 절연. 이들이 깨지면 사고로 이어짐.", k:"콘덴서 설비 사고 원인" },
  { c:"역률·콘덴서", q:"콘덴서를 전동기 부하측에 설치하는 이유는?", a:"부하와 함께 개폐되어 과보상·자기여자를 방지하고 역률 개선 효과를 높임", m:"부(하와 함께) 과자 방지", e:"모터가 꺼지면 콘덴서도 함께 꺼져 불필요한 과보상·자기여자를 막고, 가까이서 보상해 효과가 큼.", k:"콘덴서 부하측 설치" },
  // 13. 전력퓨즈
  { c:"전력퓨즈", q:"전력퓨즈가 주로 차단하는 전류는?", a:"단락전류", m:"퓨즈=단락을 빠르게 끊는다", e:"단락=두 선이 맞붙어 엄청난 전류가 흐르는 사고. 퓨즈는 이 큰 전류를 녹아 끊어 막음.", k:"전력퓨즈 단락전류" },
  { c:"전력퓨즈", q:"전력퓨즈 선정 시 고려할 사항은?", a:"보호협조, 돌입전류 부동작, 과부하전류 부동작, 정격(전압·전류·차단전류), 사용장소, 시간-전류 특성", m:"보돌 과정 사특", e:"돌입전류=기기를 켤 때 잠깐 확 흐르는 전류(이때 끊기면 안 됨). 보호협조=다른 보호장치와 끊기는 순서를 맞춤.", k:"전력퓨즈 선정" },
  { c:"전력퓨즈", q:"전력퓨즈 구입 시 고려할 사항은?", a:"정격전압, 정격전류, 정격차단전류, 사용장소", m:"전전 차사", e:"제품을 살 때 보는 핵심 스펙: 견디는 전압·전류, 끊을 수 있는 최대 전류, 어디에 쓸지.", k:"전력퓨즈 정격" },
  { c:"전력퓨즈", q:"퓨즈의 특성 3가지는?", a:"용단 특성, 전차단 특성, 단시간 허용 특성", m:"용전단", e:"용단=녹아 끊김. 전차단=완전히 끊기까지. 단시간 허용=잠깐은 견디는 한계.", k:"퓨즈 용단 특성" },
  { c:"전력퓨즈", q:"퓨즈의 장점은? (차단기 대비)", a:"고속 차단, 소형, 큰 용량 차단 가능, 릴레이·변성기 등 부가장치 불필요, 가격 저렴", m:"고소(용)릴저", e:"차단기와 비교한 장점. 작고 싸고 빠르게 끊으며, 별도 감지장치 없이 스스로 끊음.", k:"전력퓨즈 장점" },
  { c:"전력퓨즈", q:"퓨즈의 단점은? (차단기 대비)", a:"재투입 불가(1회용), 과전류 용단, 특성 조정 어려움, 비차단 전류범위 존재, 이상전압 발생, 고임피던스 지락보호 곤란", m:"재과조비 …", e:"한 번 끊기면 새로 갈아야 함. 미세한 동작값 조절이 안 되고, 어중간한 전류대엔 안 끊기는 구간(비차단 영역)이 있음.", k:"전력퓨즈 단점" },
  { c:"전력퓨즈", q:"전력퓨즈의 단점을 보완하는 대책은?", a:"결상계전기 사용, 목적에 맞는 전용 퓨즈 설치, 계통의 절연강도 확보", m:"결전(용)절(연)", e:"결상계전기=한 선이 끊겼을 때(결상) 감지해 보호하는 장치. 퓨즈만으론 부족한 부분을 보완.", k:"전력퓨즈 단점 보완" },
  { c:"전력퓨즈", q:"퓨즈의 역할을 크게 2가지로 나누면?", a:"① 정상 시 부하전류를 안전하게 통전 ② 과전류 시 차단·보호", m:"통차", e:"평소엔 전류를 그대로 흘리고, 이상 전류가 흐르면 끊어 보호하는 두 가지 역할.", k:"퓨즈 역할" },
  { c:"전력퓨즈", q:"퓨즈의 가장 큰 단점은?", a:"재투입할 수 없다(1회용 — 끊어지면 교체해야 함)", m:"끊어지면 갈아야 한다", e:"차단기는 다시 올려 쓰지만, 퓨즈는 한 번 녹으면 끝이라 새것으로 교체해야 함.", k:"퓨즈 재투입 불가" },
  { c:"전력퓨즈", q:"PF-S형 큐비클의 주차단 장치는?", a:"전력퓨즈(PF) + 개폐기(Switch)의 조합", m:"PF(퓨즈)+S(스위치)", e:"큐비클=수전설비를 담은 금속 캐비닛. PF-S형은 퓨즈와 개폐기를 묶어 주차단 장치로 씀(소규모용).", k:"PF-S형 큐비클" },
  // 14. 피뢰기
  { c:"피뢰기", q:"피뢰기의 기능과 역할은?", a:"이상전압을 대지로 방전, 속류 차단, 뇌전류·이상전압으로부터 기기 보호", m:"방속보", e:"피뢰기=벼락 같은 과전압이 오면 땅으로 흘려보내고, 곧바로 따라 흐르는 정상 전류(속류)는 끊어 기기를 지킴.", k:"피뢰기 기능 역할" },
  { c:"피뢰기", q:"피뢰기의 종류는?", a:"갭 저항형, 갭레스형, 밸브형, 밸브 저항형", m:"갭·갭레스·밸브·밸브저항", e:"갭=방전 간극(틈). 요즘은 갭이 없는 갭레스형(산화아연 ZnO)을 많이 씀.", k:"피뢰기 종류 갭레스" },
  { c:"피뢰기", q:"갭레스형 피뢰기의 특징은?", a:"직렬갭 없음, 소형·경량, 속류 없음, 빈번한 동작에 강함, 특성요소 변화 적음", m:"직소속빈", e:"직렬갭이 없어 작고 가벼우며, 따라 흐르는 속류가 거의 없어 자주 동작해도 잘 견딤.", k:"갭레스 피뢰기 특징" },
  { c:"피뢰기", q:"피뢰기 설치 시 점검 사항은?", a:"손상 여부, 1·2차 단자·볼트 체결, 절연저항", m:"(애)손단저", e:"겉이 깨지지 않았는지, 단자 볼트가 잘 조여졌는지, 절연이 살아있는지 확인.", k:"피뢰기 점검" },
  { c:"피뢰기", q:"피뢰기의 전기 점검 항목은?", a:"손상, 단자 볼트, 절연저항, 접지저항", m:"(애)손단 절접", e:"위 점검 + '접지저항' — 피뢰기는 땅으로 잘 흘려보내야 하므로 접지가 핵심.", k:"피뢰기 전기 점검" },
  { c:"피뢰기", q:"피뢰기의 기술적 요구 조건은?", a:"제한전압 낮을 것, 속류를 완전 차단할 것, 반복 동작 내량 충분할 것, 상용주파수에서 방전 안 될 것", m:"제속 반상", e:"제한전압=피뢰기 동작 시 남기는 전압(낮을수록 보호 잘 됨). 평소 전압(상용주파수)에선 동작하면 안 됨.", k:"피뢰기 구비조건" },
  { c:"피뢰기", q:"피뢰기 접지를 다른 접지와 공용하지 않는 이유는?", a:"낙뢰 이상전압이 다른 기기에 침입해 사고가 확대되는 것을 방지하기 위해", m:"낙침 확방", e:"피뢰기엔 큰 벼락 전압이 오므로 접지를 따로 둬 그 충격이 다른 장비로 번지지 않게 함.", k:"피뢰기 단독접지 이유" },
  { c:"피뢰기", q:"22.9kV 수전설비의 외부 이상전압 보호기기와 위치는?", a:"피뢰기(LA), 진공차단기(VCB) 1차측에 설치", m:"외 → 피 → 1차측", e:"외부 이상전압=주로 낙뢰. 피뢰기를 차단기 앞단(1차측)에 둬 들어오는 벼락을 먼저 막음.", k:"22.9kV 피뢰기 설치 위치" },
  { c:"피뢰기", q:"22.9kV 수전설비의 내부 개폐 이상전압 보호기기와 위치는?", a:"서지흡수기(SA), VCB 2차측과 몰드변압기 1차측 사이에 설치", m:"내 → 서 → 몰(앞)", e:"내부 이상전압=차단기를 여닫을 때 생기는 서지. 서지흡수기를 변압기 바로 앞에 둬 변압기를 보호.", k:"서지흡수기 SA 설치 위치" },
  { c:"피뢰기", q:"22.9kV Y중성점 피뢰기의 정격전압은?", a:"배전선로 18kV, 변전소 21kV", m:"배전 18 / 변전 21", e:"정격전압=피뢰기가 견디도록 정해진 기준 전압. 설치 위치(배전선로/변전소)에 따라 다름.", k:"피뢰기 정격전압 18kV 21kV" },
  // 15. 발전기·기타
  { c:"발전기·기타", q:"풍력 발전 시스템의 특징은?", a:"청정에너지, 운전·유지비 절감, 부지의 효율적 이용, 화석연료 대체", m:"청운 부화", e:"바람으로 발전하는 친환경 방식. 연료비가 없고 부지를 다른 용도와 함께 쓸 수 있음.", k:"풍력 발전 특징" },
  { c:"발전기·기타", q:"발전기의 병렬운전 조건은?", a:"기전력의 크기, 위상, 파형, 주파수가 모두 같을 것", m:"크 위 파 주", e:"여러 발전기를 함께 돌릴 때, 만드는 전압의 크기·위상·모양·주파수가 일치해야 충돌이 없음.", k:"발전기 병렬운전 조건" },
  { c:"발전기·기타", q:"동기발전기 병렬운전 시 횡류 3가지는?", a:"무효순환전류(기전력 차이), 동기화전류(위상차), 고조파 무효순환전류", m:"무동고", e:"횡류=조건이 어긋나 발전기 사이를 흐르는 전류. 전압·위상·파형 차이에서 각각 생김.", k:"동기발전기 횡류" },
  { c:"발전기·기타", q:"과전류의 종류 2가지는?", a:"과부하전류, 단락전류", m:"과 단", e:"과부하전류=큰 사고 없이 평소보다 많이 흐름. 단락전류=두 선이 붙어 갑자기 크게 흐르는 사고 전류.", k:"과전류 과부하 단락" },
  { c:"발전기·기타", q:"단락비가 큰 발전기의 특징은?", a:"치수 큼·가격 높음·손실 큼·효율 낮음(기계적 불리) / 전압변동률 작음·안정도 높음(전기적 유리)", m:"크높손낮 / (전압변동)작 (안정도)높", e:"단락비=발전기의 '튼튼함' 지표. 클수록 덩치·비용은 커지지만 전압이 안정되고 사고에 강함.", k:"단락비 큰 발전기 특징" },
  { c:"발전기·기타", q:"단락비가 더 큰 발전기는?", a:"수차 발전기", m:"물(수차)이 단락비도 크다", e:"수차 발전기(수력)는 터빈 발전기(화력)보다 단락비가 큼.", k:"수차발전기 단락비" },
  { c:"발전기·기타", q:"설비 불평형률의 원칙은?", a:"단상 접속부 기준 30% 이하", m:"불 30", e:"불평형률=세 상에 부하가 얼마나 치우쳤는지. 한쪽으로 너무 쏠리지 않게 30% 이하로 제한.", k:"설비 불평형률 30%" },
  { c:"발전기·기타", q:"설비 불평형률 30% 이하의 예외는?", a:"저압 전용 변압기, 고압·특고압 100kVA 이하 단상부하, 최대-최소차 100kVA 이하, 특고압 단상변압기 2대 역V결선", m:"저전 / 백탄 / 백차 / 역V", e:"특정 소용량·전용 설비는 다소 치우쳐도 되도록 예외를 둠.", k:"불평형률 예외 규정" },
  { c:"발전기·기타", q:"등전위 본딩의 정의는?", a:"등전위를 형성하기 위해 도전부 상호를 전기적으로 연결한 것", m:"등도연", e:"등전위 본딩=주변 금속들을 다 연결해 전압 차이를 없앰. 차이가 없으면 감전 위험이 줄어듦.", k:"등전위 본딩" },
  { c:"발전기·기타", q:"태양광 발전의 장단점은?", a:"장점: 효율 일정·어디든 설치·반영구적·산란광 이용 / 단점: 에너지밀도 낮음·흐린날 발전량 저하·초기 설치비 높음", m:"장 효어반산 / 단 밀흐비", e:"산란광=구름에 퍼진 빛도 일부 발전 가능. 다만 빛이 약하면(흐린날) 발전량↓, 초기 투자비↑.", k:"태양광 발전 장단점" },
];

const CATS = ["전체", ...Array.from(new Set(CARDS.map((c) => c.c)))];
const STORE_KEY = "elec120:progress:v1";

// 라이트너 박스(1~5)별 다음 복습 간격(ms)
const INTERVAL = { 1: 0, 2: 1*864e5, 3: 3*864e5, 4: 7*864e5, 5: 16*864e5 };
const MASTER_BOX = 4; // 4박스 이상이면 '마스터'로 집계

const gImg = (k) => `https://www.google.com/search?tbm=isch&q=${encodeURIComponent("전기기사 " + k)}`;
const yt = (k) => `https://www.youtube.com/results?search_query=${encodeURIComponent("전기기사 " + k)}`;
const norm = (s) => (s || "").toLowerCase().replace(/[^0-9a-z가-힣]/g, "");
const defCard = () => ({ box: 1, due: 0, seen: 0, correct: 0, wrong: 0 });

function fmtDue(due) {
  const d = due - Date.now();
  if (d <= 0) return "지금 복습 가능";
  const days = Math.ceil(d / 864e5);
  if (days >= 1) return `약 ${days}일 후 복습`;
  return `약 ${Math.ceil(d / 36e5)}시간 후 복습`;
}

// 답을 항목별로 분리해 한 줄씩 보여주기 위한 분할기
// 분리 기준: 원문자(①②③…), " / " 그룹 구분, 쉼표, " + ". (가운뎃점 ·은 합성어 보존을 위해 분리하지 않음)
function splitAnswer(a) {
  if (!a) return [];
  const s = a.replace(/[①②③④⑤⑥⑦⑧⑨⑩]/g, "\u0001");
  const lines = [];
  s.split(/\u0001|\s\/\s/).forEach((g) => {
    g.split(/\s*,\s*|\s*\+\s*/).forEach((x) => { const t = x.trim(); if (t) lines.push(t); });
  });
  return lines;
}

// 암기법에서 핵심 글자(두문자)만 순서대로 추출. 괄호 설명·공백·기호는 제거.
function mnemonicKeys(m) {
  if (!m) return [];
  const s = m.replace(/\([^)]*\)/g, "").replace(/[\s·~!?…→/^↓↑.,]/g, "");
  return Array.from(s);
}

// 각 답 줄에 대응되는 암기법 글자를 찾아 밑줄 위치를 표시.
// 정렬이 맞을 때만(글자 수 ≈ 줄 수) 적용해 엉뚱한 밑줄을 피함.
function highlightLines(lines, mnemonic) {
  const keys = mnemonicKeys(mnemonic);
  const aligned = keys.length > 0 && Math.abs(keys.length - lines.length) <= 1;
  if (!aligned) return lines.map((l) => ({ text: l }));
  const used = new Array(keys.length).fill(false);
  return lines.map((line) => {
    const lc = line.toLowerCase();
    for (let k = 0; k < keys.length; k++) {
      if (used[k]) continue;
      const idx = lc.indexOf(keys[k].toLowerCase());
      if (idx >= 0) { used[k] = true; return { text: line, hi: [idx, idx + keys[k].length] }; }
    }
    return { text: line };
  });
}

// 통일된 선형 아이콘 (currentColor 상속 → 버튼/라벨 색을 그대로 따라감)
function Icon({ name, size = 15 }) {
  const p = { width:size, height:size, viewBox:"0 0 24 24", fill:"none", stroke:"currentColor",
    strokeWidth:2, strokeLinecap:"round", strokeLinejoin:"round", style:{ display:"block", flexShrink:0 } };
  switch (name) {
    case "shuffle": return (<svg {...p}><path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="m15 15 6 6"/><path d="m4 4 5 5"/></svg>);
    case "review":  return (<svg {...p}><path d="M23 4v6h-6"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>);
    case "edit":    return (<svg {...p}><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>);
    case "box":     return (<svg {...p}><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.27 6.96 8.73 5.05 8.73-5.05"/><path d="M12 22.08V12"/></svg>);
    case "star":    return (<svg {...p} fill="currentColor" stroke="none"><path d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.46L12 17.8l-5.8 3.05 1.1-6.46-4.69-4.58 6.49-.94z"/></svg>);
    case "bulb":    return (<svg {...p}><path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5.76.76 1.23 1.52 1.41 2.5"/></svg>);
    case "image":   return (<svg {...p}><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>);
    case "play":    return (<svg {...p}><circle cx="12" cy="12" r="10"/><path d="m10 8 6 4-6 4Z" fill="currentColor"/></svg>);
    case "clock":   return (<svg {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>);
    case "check":   return (<svg {...p}><path d="M20 6 9 17l-5-5"/></svg>);
    case "x":       return (<svg {...p}><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>);
    case "reset":   return (<svg {...p}><path d="M1 4v6h6"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/></svg>);
    case "help":    return (<svg {...p}><circle cx="12" cy="12" r="10"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>);
    default: return null;
  }
}

export default function ElecFlashcardsV2() {
  const [prog, setProg] = useState({});
  const [loaded, setLoaded] = useState(false);
  const [cat, setCat] = useState("전체");
  const [query, setQuery] = useState("");
  const [dueOnly, setDueOnly] = useState(false);
  const [boxFilter, setBoxFilter] = useState(null);
  const [showHelp, setShowHelp] = useState(false);
  const [inputMode, setInputMode] = useState(false);
  const [pos, setPos] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [typed, setTyped] = useState("");

  // ── 진도 불러오기(영구 저장) ──
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) setProg(JSON.parse(raw));
    } catch (_) { /* 저장 데이터 없음 or 미지원 → 빈 상태로 시작 */ }
    setLoaded(true);
  }, []);

  const save = useCallback((next) => {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(next)); } catch (_) {}
  }, []);

  const getP = useCallback((i) => prog[i] || defCard(), [prog]);

  // ── 현재 범위(분류/검색/복습필터) ──
  const baseIdx = useMemo(() => {
    const now = Date.now();
    return CARDS.map((c, i) => i).filter((i) => {
      const c = CARDS[i];
      if (cat !== "전체" && c.c !== cat) return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        if (!(c.q + " " + c.a + " " + c.m + " " + c.c).toLowerCase().includes(q)) return false;
      }
      if (dueOnly) {
        const p = prog[i] || defCard();
        if (p.due > now) return false;
      }
      if (boxFilter && (prog[i]?.box || 1) !== boxFilter) return false;
      return true;
    }).sort((a, b) => {
      // 복습 우선순위: 박스 낮은 것 → 마감 빠른 것
      const pa = prog[a] || defCard(), pb = prog[b] || defCard();
      if (pa.box !== pb.box) return pa.box - pb.box;
      return pa.due - pb.due;
    });
  }, [cat, query, dueOnly, boxFilter, prog]);

  const [order, setOrder] = useState([]);
  useEffect(() => { setOrder(baseIdx); setPos(0); setRevealed(false); setTyped(""); }, [baseIdx]);

  const total = order.length;
  const curIdx = order[pos];
  const card = curIdx != null ? CARDS[curIdx] : null;
  const cur = curIdx != null ? getP(curIdx) : null;

  const masteredAll = useMemo(() => CARDS.filter((_, i) => (prog[i]?.box || 1) >= MASTER_BOX).length, [prog]);
  const dueCountAll = useMemo(() => {
    const now = Date.now();
    return CARDS.filter((_, i) => (prog[i]?.due ?? 0) <= now).length;
  }, [prog]);
  const globalPct = Math.round((masteredAll / CARDS.length) * 100);
  const boxDist = useMemo(() => {
    const d = [0, 0, 0, 0, 0, 0];
    CARDS.forEach((_, i) => { d[(prog[i]?.box || 1)]++; });
    return d;
  }, [prog]);

  const go = useCallback((dir) => {
    setRevealed(false); setTyped("");
    setPos((p) => {
      if (order.length === 0) return 0;
      let n = p + dir;
      if (n < 0) n = order.length - 1;
      if (n >= order.length) n = 0;
      return n;
    });
  }, [order.length]);

  const shuffle = useCallback(() => {
    const a = [...baseIdx];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; }
    setOrder(a); setPos(0); setRevealed(false); setTyped("");
  }, [baseIdx]);

  // ── 채점 → 라이트너 박스 갱신 + 저장 ──
  const grade = useCallback((ok) => {
    if (curIdx == null) return;
    const c = getP(curIdx);
    const box = ok ? Math.min(c.box + 1, 5) : 1;
    const due = Date.now() + INTERVAL[box];
    const next = { ...prog, [curIdx]: {
      box, due, seen: c.seen + 1,
      correct: c.correct + (ok ? 1 : 0),
      wrong: c.wrong + (ok ? 0 : 1),
    }};
    setProg(next);
    save(next);
    go(1);
  }, [curIdx, prog, getP, save, go]);

  const resetAll = useCallback(() => {
    if (!window.confirm("모든 진도(박스·복습 일정·통계)를 지울까요?")) return;
    setProg({}); save({}); setPos(0); setRevealed(false); setTyped("");
  }, [save]);

  // ── 키보드 ──
  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") {
        if ((e.key === "Enter") && inputMode && !revealed) { e.preventDefault(); setRevealed(true); }
        return;
      }
      if (e.code === "Space" || e.key === "Enter") { e.preventDefault(); if (!inputMode) setRevealed((r)=>!r); }
      else if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
      else if (e.key === "1" && revealed) grade(false);
      else if (e.key === "2" && revealed) grade(true);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, grade, inputMode, revealed]);

  const matchHint = useMemo(() => {
    if (!card || !revealed || !typed.trim()) return null;
    const t = norm(typed), m = norm(card.m);
    if (t.length >= 2 && (m.includes(t) || t.includes(m))) return "ok";
    return "diff";
  }, [card, revealed, typed]);

  if (!loaded) {
    return (
      <div className="min-h-screen flex items-center justify-center"
           style={{ background: "#0F1620", color: "#8B97A7", fontFamily: "system-ui" }}>
        <div className="text-sm">진도를 불러오는 중…</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full" style={{ background: "#0F1620", color: "#E7ECF2",
      fontFamily: "ui-sans-serif, system-ui, 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif" }}>
      <style>{`
        @keyframes rin{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
        .rin{animation:rin .3s cubic-bezier(.2,.7,.3,1)}
        .cardsh{box-shadow:0 24px 60px -24px rgba(0,0,0,.7), inset 0 1px 0 rgba(255,255,255,.04)}
        @media (prefers-reduced-motion: reduce){.rin{animation:none}}
        .chip::-webkit-scrollbar{height:0}
      `}</style>

      <div className="max-w-2xl mx-auto px-4 py-6 sm:py-8">
        {/* 헤더 */}
        <header className="mb-4">
          <div className="flex items-center justify-between gap-3">
            <h1 className="text-[17px] sm:text-xl font-extrabold tracking-tight flex items-center flex-wrap gap-x-1.5" style={{ color: "#FFFFFF" }}>
              <span>전기기사 실기</span>
              <span className="text-[12px] font-black px-1.5 py-0.5 rounded-md" style={{ background:"#3DDC97", color:"#06281D" }}>YS</span>
              <span>단답 정복</span>
            </h1>
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xs tabular-nums hidden sm:inline" style={{ color: "#8B97A7" }}>마스터 {masteredAll}/{CARDS.length} · {globalPct}%</span>
              <button onClick={()=>setShowHelp(true)} aria-label="사용법 도움말"
                className="inline-flex items-center justify-center rounded-full border"
                style={{ width:"28px", height:"28px", background:"#16202C", borderColor:"#2E5A48", color:"#9EE9C6" }}>
                <Icon name="help" size={16}/>
              </button>
            </div>
          </div>
          <p className="text-xs mt-1" style={{ color: "#8B97A7" }}>
            오늘 복습할 카드 <b style={{ color: "#3DDC97" }}>{dueCountAll}</b>개 · 맞히면 다음 복습 간격이 늘어납니다
          </p>
          <div className="h-1 w-full rounded-full mt-2.5 overflow-hidden" style={{ background: "#1C2735" }}>
            <div className="h-full rounded-full transition-all duration-300"
                 style={{ width: `${globalPct}%`, background: "linear-gradient(90deg,#3DDC97,#2BB3C0)" }} />
          </div>
          {/* 박스 분포 (클릭하면 해당 박스 문제만 보기) */}
          <div className="flex gap-1.5 mt-2.5">
            {[1,2,3,4,5].map((b) => {
              const active = boxFilter === b;
              const empty = boxDist[b] === 0;
              return (
                <button key={b} onClick={() => setBoxFilter(active ? null : b)} disabled={empty}
                  className="flex-1 text-center rounded-md py-1 border transition disabled:opacity-40 disabled:cursor-default"
                  style={ active ? { background:"#13322A", borderColor:"#3DDC97" } : { background:"#16202C", borderColor:"#243343" } }>
                  <div className="text-[10px]" style={{ color: active ? "#9EE9C6" : "#6E7C8C" }}>박스{b}</div>
                  <div className="text-xs font-bold tabular-nums" style={{ color: active ? "#3DDC97" : (b>=MASTER_BOX ? "#3DDC97" : "#C7D5E3") }}>{boxDist[b]}</div>
                </button>
              );
            })}
          </div>
          {boxFilter && (
            <div className="mt-2 flex items-center justify-between text-xs rounded-lg px-3 py-1.5"
                 style={{ background:"#13251F", border:"1px solid #2E5A48", color:"#9EE9C6" }}>
              <span>박스 {boxFilter} 카드만 보는 중 · {order.length}장</span>
              <button onClick={()=>setBoxFilter(null)} className="font-bold underline">전체 보기</button>
            </div>
          )}
        </header>

        {/* 분류 칩 */}
        <div className="chip flex gap-1.5 overflow-x-auto pb-2 -mx-1 px-1 mb-3">
          {CATS.map((c) => (
            <button key={c} onClick={() => setCat(c)}
              className="shrink-0 text-xs font-semibold px-3 py-1.5 rounded-full border transition-colors"
              style={ cat===c
                ? { background:"#3DDC97", color:"#06281D", borderColor:"#3DDC97" }
                : { background:"#16202C", color:"#AEB9C7", borderColor:"#243343" } }>
              {c}
            </button>
          ))}
        </div>

        {/* 검색 + 모드 토글 */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <input value={query} onChange={(e)=>setQuery(e.target.value)}
            placeholder="키워드 검색 (예: 코로나, 접지, 콘덴서)"
            className="flex-1 min-w-[160px] text-sm px-3 py-2 rounded-lg border outline-none focus:ring-2"
            style={{ background:"#16202C", borderColor:"#243343", color:"#E7ECF2", ['--tw-ring-color']:"#3DDC97" }} />
          <button onClick={shuffle} className="text-sm px-3 py-2 rounded-lg border inline-flex items-center gap-1.5"
            style={{ background:"#16202C", borderColor:"#243343", color:"#CFD8E3" }}><Icon name="shuffle" size={14}/>섞기</button>
          <button onClick={()=>setDueOnly(v=>!v)} className="text-sm px-3 py-2 rounded-lg border inline-flex items-center gap-1.5"
            style={ dueOnly ? { background:"#2A3A2F", borderColor:"#3DDC97", color:"#9EE9C6" } : { background:"#16202C", borderColor:"#243343", color:"#CFD8E3" } }>
            <Icon name={dueOnly ? "check" : "review"} size={14}/>복습할 것만
          </button>
          <button onClick={()=>{ setInputMode(v=>!v); setRevealed(false); setTyped(""); }} className="text-sm px-3 py-2 rounded-lg border inline-flex items-center gap-1.5"
            style={ inputMode ? { background:"#33291A", borderColor:"#E0A050", color:"#F0C58A" } : { background:"#16202C", borderColor:"#243343", color:"#CFD8E3" } }>
            <Icon name={inputMode ? "check" : "edit"} size={14}/>직접 입력
          </button>
        </div>

        {total === 0 || !card ? (
          <div className="rounded-2xl border px-6 py-14 text-center"
               style={{ background:"#16202C", borderColor:"#243343", color:"#8B97A7" }}>
            {dueOnly ? "지금 복습할 카드가 없어요. 잠시 후 다시 오거나 필터를 해제하세요." : "해당하는 카드가 없습니다."}
          </div>
        ) : (
          <>
            {/* 카드 */}
            {inputMode ? (
              <div className="w-full rounded-2xl cardsh border px-5 sm:px-6 py-6 min-h-[330px] flex flex-col"
                   style={{ background:"linear-gradient(180deg,#1A2533,#141D28)", borderColor:"#283A4C" }}>
                <CardHead card={card} cur={cur} pos={pos} len={order.length} />
                <div className="text-[17px] sm:text-lg font-bold leading-snug" style={{ color:"#FFFFFF" }}>{card.q}</div>
                <div className="mt-4 pt-4 border-t flex-1" style={{ borderColor:"#243343" }}>
                  <label className="text-xs font-bold" style={{ color:"#E0A050" }}>답 또는 암기법을 직접 입력해 보세요</label>
                  <textarea value={typed} onChange={(e)=>setTyped(e.target.value)} rows={2}
                    placeholder="예: 극정임리 …  (Enter로 정답 확인)"
                    className="w-full mt-2 text-sm px-3 py-2 rounded-lg border outline-none focus:ring-2 resize-y"
                    style={{ background:"#0F1822", borderColor:"#2B4156", color:"#E7ECF2", ['--tw-ring-color']:"#E0A050" }} />
                  {!revealed ? (
                    <button onClick={()=>setRevealed(true)}
                      className="mt-3 w-full py-2.5 rounded-lg text-sm font-bold"
                      style={{ background:"#E0A050", color:"#2A1B06" }}>정답 확인</button>
                  ) : (
                    <Answer card={card} cur={cur} matchHint={matchHint} />
                  )}
                </div>
              </div>
            ) : (
              <button onClick={()=>setRevealed(r=>!r)}
                className="w-full text-left rounded-2xl cardsh border px-5 sm:px-6 py-6 min-h-[330px] flex flex-col active:scale-[.997] transition-transform focus:outline-none focus-visible:ring-2"
                style={{ background:"linear-gradient(180deg,#1A2533,#141D28)", borderColor:"#283A4C", ['--tw-ring-color']:"#E0A050" }}>
                <CardHead card={card} cur={cur} pos={pos} len={order.length} />
                <div className="text-[17px] sm:text-lg font-bold leading-snug" style={{ color:"#FFFFFF" }}>{card.q}</div>
                <div className="mt-4 pt-4 border-t flex-1" style={{ borderColor:"#243343" }}>
                  {revealed
                    ? <Answer card={card} cur={cur} matchHint={null} />
                    : <div className="h-full flex items-center justify-center">
                        <span className="text-sm select-none" style={{ color:"#5E6B7A" }}>클릭하거나 스페이스바를 눌러 답 보기</span>
                      </div>}
                </div>
              </button>
            )}

            {/* 채점 버튼 (답을 본 뒤에만 활성) */}
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <button onClick={()=>grade(false)} disabled={!revealed}
                className="py-3 rounded-xl text-sm font-bold border transition disabled:opacity-35"
                style={{ background:"#2A1E1A", borderColor:"#7A4A38", color:"#F0A988" }}>
                {inputMode ? "틀렸어요" : "아직 몰라요"} <span className="opacity-50 text-xs">(1)</span>
              </button>
              <button onClick={()=>grade(true)} disabled={!revealed}
                className="py-3 rounded-xl text-sm font-bold transition disabled:opacity-35"
                style={{ background:"#0E7C66", color:"#FFFFFF" }}>
                {inputMode ? "맞았어요" : "외웠어요"} <span className="opacity-70 text-xs">(2)</span>
              </button>
            </div>

            {/* 내비 */}
            <div className="mt-2.5 flex items-center justify-between text-sm" style={{ color:"#9AA7B6" }}>
              <button onClick={()=>go(-1)} className="px-3 py-2 rounded-lg hover:bg-[#16202C] transition">← 이전</button>
              {!inputMode && (
                <button onClick={()=>setRevealed(r=>!r)} className="px-3 py-2 rounded-lg font-medium hover:bg-[#16202C] transition">
                  {revealed ? "답 숨기기" : "답 보기"}
                </button>
              )}
              <button onClick={()=>go(1)} className="px-3 py-2 rounded-lg hover:bg-[#16202C] transition">다음 →</button>
            </div>

            <div className="mt-4 flex items-center justify-between gap-3 text-xs" style={{ color:"#6E7C8C" }}>
              <span>이 범위 {total}장 · 단축키 스페이스/←→/1/2</span>
              <button onClick={resetAll}
                className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[13px] font-bold"
                style={{ background:"#2A1B1B", borderColor:"#7A4A48", color:"#F0A8A0" }}>
                <Icon name="reset" size={13}/>진도 초기화
              </button>
            </div>
          </>
        )}

        {showHelp && (
          <div onClick={()=>setShowHelp(false)} className="fixed inset-0 z-50 flex items-center justify-center p-4"
               style={{ background:"rgba(5,9,14,.72)" }}>
            <div onClick={(e)=>e.stopPropagation()} className="w-full max-w-md rounded-2xl border max-h-[85vh] overflow-y-auto cardsh"
                 style={{ background:"#141D28", borderColor:"#283A4C" }}>
              <div className="flex items-center justify-between px-5 py-3 border-b sticky top-0" style={{ borderColor:"#243343", background:"#141D28" }}>
                <h2 className="text-sm font-bold" style={{ color:"#FFFFFF" }}>사용법 도움말</h2>
                <button onClick={()=>setShowHelp(false)} aria-label="닫기" className="rounded-md p-1" style={{ color:"#9AA7B6" }}><Icon name="x" size={18}/></button>
              </div>
              <div className="px-5 py-4 space-y-3.5">
                <HelpRow icon="bulb" title="기본 학습">
                  카드를 클릭(또는 스페이스바)하면 답·암기법·쉬운 풀이가 펼쳐집니다. 먼저 답을 머릿속으로 떠올린 뒤 확인하세요.
                </HelpRow>
                <HelpRow icon="check" title="채점: 외웠어요 / 아직 몰라요">
                  답을 본 뒤 두 버튼으로 채점합니다. 이 결과가 아래의 박스 단계에 반영됩니다. (단축키 1=몰라요, 2=외웠어요)
                </HelpRow>
                <HelpRow icon="box" title="박스 = 간격 반복(외운 정도)">
                  카드마다 박스 1~5단계가 있어요. 맞히면 한 단계 올라가며 다음 복습이 <b style={{color:"#9EE9C6"}}>1·3·7·16일</b> 뒤로 미뤄지고, 틀리면 1단계로 떨어져 곧 다시 나옵니다. 상단 박스 숫자를 누르면 그 박스의 카드만 모아 볼 수 있어요.
                </HelpRow>
                <HelpRow icon="review" title="복습할 것만">
                  켜면 지금 복습할 때가 된 카드만, 약한(낮은 박스) 순으로 보여줍니다. 매일 이것만 처리하면 효율적이에요.
                </HelpRow>
                <HelpRow icon="edit" title="직접 입력(능동 회상)">
                  답이나 암기법을 직접 타이핑한 뒤 채점합니다. 입력이 암기법과 일치하면 표시해 줘요. 손으로 떠올리는 연습이라 실기에 가깝습니다.
                </HelpRow>
                <HelpRow icon="star" title="암기법 밑줄">
                  답에서 암기법을 만든 글자에 <span style={{color:"#F4C77A", textDecoration:"underline", textDecorationColor:"#E0A050", fontWeight:700}}>밑줄</span>이 그어져, 두문자가 어떻게 만들어졌는지 한눈에 보입니다.
                </HelpRow>
                <HelpRow icon="image" title="그림·영상으로 보기">
                  답 아래 버튼으로 해당 개념의 그림 검색·관련 영상 검색을 새 탭에서 열 수 있어요.
                </HelpRow>
                <HelpRow icon="reset" title="진도 저장 & 초기화">
                  진도는 자동 저장되어 다음에 열어도 그대로 유지됩니다. 처음부터 다시 하려면 '진도 초기화'를 누르세요.
                </HelpRow>
                <div className="rounded-lg px-3 py-2.5 text-[12px]" style={{ background:"#16202C", border:"1px solid #243343", color:"#9AA7B6" }}>
                  <b style={{color:"#C7D5E3"}}>단축키</b> · 스페이스/Enter: 답 보기 · ← →: 이동 · 1: 아직 몰라요 · 2: 외웠어요
                </div>
                <p className="text-[11px]" style={{ color:"#6E7C8C" }}>
                  ※ 추천 흐름: 처음엔 전체를 한 바퀴 돌려 박스를 쌓고, 이후엔 '복습할 것만 + 직접 입력'으로 매일 약한 카드만 회독하세요.
                </p>
              </div>
            </div>
          </div>
        )}

        <footer className="mt-8 text-[11px] leading-relaxed" style={{ color:"#5E6B7A" }}>
          ※ 진도는 자동 저장되어 다음에 열어도 유지됩니다. 라이트너 박스: 맞히면 1→5단계로 올라가며 복습 간격(1·3·7·16일)이 늘고, 틀리면 1단계로 돌아옵니다.
        </footer>
      </div>
    </div>
  );
}

function HelpRow({ icon, title, children }) {
  return (
    <div className="flex items-start gap-3">
      <span className="shrink-0 mt-0.5 inline-flex items-center justify-center rounded-md"
            style={{ width:"28px", height:"28px", background:"#1B2A3A", color:"#7FB8E6" }}>
        <Icon name={icon} size={15}/>
      </span>
      <div className="text-[13px] leading-relaxed">
        <div className="font-bold" style={{ color:"#E7ECF2" }}>{title}</div>
        <div style={{ color:"#AEB9C7" }}>{children}</div>
      </div>
    </div>
  );
}

function CardHead({ card, cur, pos, len }) {
  return (
    <div className="flex items-center justify-between mb-3">
      <div className="flex items-center gap-2">
        <span className="text-[10px] font-bold tracking-widest px-2 py-1 rounded" style={{ background:"#0E7C66", color:"#D8FBEF" }}>{card.c}</span>
        <span className="text-[10px] font-bold px-2 py-1 rounded inline-flex items-center gap-1" style={{ background:"#1B2A3A", color:"#7FB8E6" }}><Icon name="box" size={12}/>박스 {cur?.box || 1}/5</span>
      </div>
      <span className="text-xs tabular-nums" style={{ color:"#6E7C8C" }}>{pos + 1} / {len}</span>
    </div>
  );
}

function Answer({ card, cur, matchHint }) {
  return (
    <div className="rin space-y-3">
      {matchHint && (
        <div className="rounded-lg px-3 py-2 text-sm font-semibold inline-flex items-center gap-2 w-full"
             style={ matchHint==="ok" ? { background:"#1E3326", color:"#9EE9C6", border:"1px solid #3A5A3D" } : { background:"#33231A", color:"#F0B88A", border:"1px solid #6A4A38" } }>
          <Icon name={matchHint==="ok" ? "check" : "x"} size={16}/>
          {matchHint==="ok" ? "암기법과 일치해요!" : "암기법과 달라요 — 답을 확인하고 스스로 채점하세요"}
        </div>
      )}
      <div>
        <span className="text-[10px] font-bold tracking-widest" style={{ color:"#E0A050" }}>답</span>
        {(() => {
          const lines = splitAnswer(card.a);
          if (lines.length <= 1) {
            return <p className="mt-1.5 text-[15px] leading-relaxed" style={{ color:"#E7ECF2" }}>{card.a}</p>;
          }
          const hl = highlightLines(lines, card.m);
          return (
            <ul className="mt-2 space-y-2">
              {hl.map((it, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="flex-shrink-0 inline-flex items-center justify-center text-[11px] font-bold rounded-full"
                        style={{ width:"20px", height:"20px", background:"#0E7C66", color:"#D8FBEF", marginTop:"1px" }}>{i+1}</span>
                  <span className="text-[15px] leading-relaxed" style={{ color:"#E7ECF2" }}>
                    {it.hi ? (<>
                      {it.text.slice(0, it.hi[0])}
                      <span style={{ color:"#F4C77A", fontWeight:800, textDecoration:"underline",
                        textDecorationColor:"#E0A050", textDecorationThickness:"2px", textUnderlineOffset:"3px" }}>
                        {it.text.slice(it.hi[0], it.hi[1])}
                      </span>
                      {it.text.slice(it.hi[1])}
                    </>) : it.text}
                  </span>
                </li>
              ))}
            </ul>
          );
        })()}
      </div>
      {card.m && (
        <div className="rounded-lg px-3 py-2.5 flex items-start gap-2" style={{ background:"#22301F", border:"1px solid #3A5A3D" }}>
          <span style={{ color:"#9EE9C6", marginTop:"2px" }}><Icon name="star" size={14}/></span>
          <span><span className="text-xs font-bold" style={{ color:"#9EE9C6" }}>암기법&nbsp;</span>
          <span className="text-sm font-semibold" style={{ color:"#D8FBEF" }}>{card.m}</span></span>
        </div>
      )}
      {card.e && (
        <div className="rounded-lg px-3 py-2.5 flex items-start gap-2" style={{ background:"#1B2A3A", border:"1px solid #2B4156" }}>
          <span style={{ color:"#7FB8E6", marginTop:"2px" }}><Icon name="bulb" size={14}/></span>
          <span><span className="text-xs font-bold" style={{ color:"#7FB8E6" }}>쉬운 풀이&nbsp;</span>
          <span className="text-[13.5px] leading-relaxed" style={{ color:"#C7D5E3" }}>{card.e}</span></span>
        </div>
      )}
      <div className="flex flex-wrap items-center gap-2 pt-0.5">
        <a href={gImg(card.k)} target="_blank" rel="noreferrer" onClick={(e)=>e.stopPropagation()}
          className="text-xs font-medium px-2.5 py-1.5 rounded-md border inline-flex items-center gap-1.5" style={{ background:"#16202C", borderColor:"#34465A", color:"#AFC3D6" }}><Icon name="image" size={13}/>그림으로 보기</a>
        <a href={yt(card.k)} target="_blank" rel="noreferrer" onClick={(e)=>e.stopPropagation()}
          className="text-xs font-medium px-2.5 py-1.5 rounded-md border inline-flex items-center gap-1.5" style={{ background:"#16202C", borderColor:"#34465A", color:"#AFC3D6" }}><Icon name="play" size={13}/>관련 영상 검색</a>
        <span className="text-[11px] ml-auto inline-flex items-center gap-1" style={{ color:"#6E7C8C" }}>{cur ? <><Icon name="clock" size={12}/>{fmtDue(cur.due)}</> : ""}</span>
      </div>
    </div>
  );
}
