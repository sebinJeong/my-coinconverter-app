# ₿ The Coins Converter

> 실시간 코인 시세를 확인하고 USD를 다양한 암호화폐로 즉시 변환해볼 수 있는 웹 애플리케이션입니다.

## Live Demo
**[🔗 웹사이트 방문하기](https://sebinjeong.github.io/my-coinconverter-app/)**

## 주요 기능 (Key Features)

- **실시간 시세 연동**: CoinPaprika API를 사용하여 최신 암호화폐 가격 정보를 가져옵니다.
- **스마트 변환**: USD 금액 입력 시 선택한 코인으로 즉시 환산된 결과를 보여줍니다.

##  사용 기술 (Tech Stack)

- **Frontend**: React (Functional Components, Hooks)
- **State Management**: `useState`, `useEffect`
- **Styling**: CSS Modules (scoped CSS for component-level styling)
- **Deployment**: GitHub Pages (`gh-pages`)
- **API**: [CoinPaprika API](https://api.coinpaprika.com/)

## 📂 프로젝트 구조 (Project Structure)

```text
src/
 ┣ css/
 ┃ ┣ App.module.css             # 전체 레이아웃 및 배경 스타일
 ┃ ┗ CoinConverter.module.css   # 컨버터 박스 및 애니메이션 스타일
 ┣ App.jsx                      # 메인 로직 및 코인 변환 시스템
 ┗ main.jsx                     # 리액트 엔트리 포인트