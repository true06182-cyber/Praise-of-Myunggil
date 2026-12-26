# 명길 찬양 (PRAISE OF MYUNG-GIL)

명길의 음악적 정체성과 철학을 헤비메탈 기념관 콘셉트로 기록한 정적 웹사이트입니다.

## 로컬에서 실행

빌드 과정 없이 루트의 `index.html`을 브라우저로 열거나, 로컬 서버를 사용합니다.

```bash
python3 -m http.server 4173
```

그 다음 `http://localhost:4173`에 접속합니다.

## GitHub Pages 배포

1. 저장소의 `Settings` → `Pages`를 엽니다.
2. `Build and deployment`의 Source를 `Deploy from a branch`로 선택합니다.
3. 배포 브랜치와 루트 디렉터리 `/ (root)`를 선택합니다.
4. 저장소 주소의 하위 경로에서도 작동하도록 모든 리소스는 상대경로로 작성되어 있습니다.

정적 호스팅에 필요한 루트 파일로 배포할 수 있도록 `.nojekyll`을 포함할 수 있습니다.

## 콘텐츠 수정

모든 주요 데이터는 `js/data.js`에 있습니다.

- `guitars`: 기타 및 장비 카드
- `achievements`: 업적 및 목표 카드
- `quotes`: 명언 카드
- `tracks`: 음악 플레이어 곡 목록

새 명언을 추가할 때는 `quotes` 배열에 다음 구조를 추가합니다.

```js
{
  id: 9,
  category: "music",
  categoryLabel: "MUSIC",
  quote: "새 명언",
  description: "명언 해설",
  featured: false
}
```

새 업적은 `achievements` 배열에 추가하고 확인된 실제 활동과 미래 목표를 각각 `achieved: true` 또는 `false`로 구분합니다.

## 음악 파일 추가

`js/data.js`의 `tracks`에 직접 제작했거나 사용 권한이 있는 파일을 추가합니다.

```js
{
  id: 1,
  title: "곡 제목",
  artist: "아티스트",
  src: "assets/audio/track.mp3",
  cover: "assets/images/track-cover.jpg"
}
```

재생목록이 비어 있으면 플레이어는 오류 없이 대기 상태를 유지합니다. 사용자가 재생 버튼을 누르기 전에는 오디오를 재생하지 않습니다.