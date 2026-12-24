# Next-app-template

Next.js(App Router) 기반 앱 템플릿입니다. BFF(Next Route Handler)로 백엔드를 감싸고, 클라이언트는 `axios`(`baseURL: /api`)로 같은 출처 API만 호출하는 구조를 전제로 합니다.

## 스택

- [Next.js 16](https://nextjs.org/docs) · React 19 · TypeScript
- 스타일: [Tailwind CSS v4](https://tailwindcss.com/) · [shadcn/ui](https://ui.shadcn.com/) · [tw-animate-css](https://github.com/Wombosvideo/tw-animate-css)
- 테마: [next-themes](https://github.com/pacocoursey/next-themes)
- 데이터: [TanStack Query](https://tanstack.com/query) · [axios](https://axios-http.com/)
- 상태: [Zustand](https://zustand-demo.pmnd.rs/)
- UI: [lucide-react](https://lucide.dev/) · [react-responsive](https://github.com/contra/react-responsive) (반응형·사이드바 등)

## 시작하기

```bash
pnpm install
pnpm dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 을 엽니다.

빌드·실행:

```bash
pnpm build
pnpm start
```

## 환경 변수

| 변수                         | 용도                                                                                                                  |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_API_SERVER_URL` | 서버 전용 axios(`serverApi`) 베이스 URL. `apiHandler`가 백엔드로 프록시할 때 사용합니다. 끝에 `/` 를 붙이지 않습니다. |

`.env.local` 예시:

```env
NEXT_PUBLIC_API_SERVER_URL=https://api.example.com
```

## 폴더 구조

```text
next-app-template/
├── public/
│   ├── fonts/                         # Pretendard 등 웹폰트
│   └── icons/                         # favicon 등
├── src/
│   ├── app/
│   │   ├── (home)/                    # 라우트 그룹 (URL 경로에 포함되지 않음)
│   │   │   ├── layout.tsx             # 루트 레이아웃 · Provider · 사이드바/헤더/푸터
│   │   │   ├── page.tsx               # `/` 페이지
│   │   │   └── _components/           # 이 세그먼트 전용 컴포넌트 (비공개 폴더)
│   │   ├── api/                       # Route Handlers (URL: /api/...)
│   │   │   ├── auth/login/route.ts
│   │   │   └── test/route.ts
│   │   └── _styles/
│   │       └── globals.css            # 전역 스타일 · shadcn 테마
│   ├── components/
│   │   ├── common/                    # 전역 모달 등 공통 UI
│   │   ├── layout/                    # Header, Footer, AppSidebar, ThemeProvider, QueryProvider …
│   │   └── ui/                        # shadcn UI · sidebar-context 등
│   ├── hooks/                         # 클라이언트 훅 (TanStack Query, 반응형 등)
│   ├── libs/                          # 공용 유틸 · axios · BFF baseHandler
│   ├── services/                      # 도메인별 클라이언트 API 함수·타입
│   │   └── test/
│   │       ├── test.type.ts
│   │       └── test.api.ts
│   └── stores/                        # Zustand 스토어
├── components.json                    # shadcn CLI 설정
├── next.config.ts
├── postcss.config.mjs
├── tsconfig.json
└── package.json
```

경로 별칭은 `tsconfig.json`의 `@/*` → `src/*` 입니다 (예: `@/libs/utils`, `@/services/test/test.api`).

## 디렉터리 역할 & 사용 방법

### `src/app`

- **페이지·레이아웃**: `app/(home)/page.tsx` 가 `/` 를 담당합니다. 라우트 그룹 `(home)` 은 URL에 나타나지 않습니다.
- **전역 레이아웃**: `(home)/layout.tsx` 에서 `ThemeProvider`, `QueryProvider`, `TooltipProvider`, `SidebarProvider`, `AppSidebar`, `SidebarInset`, Sonner `Toaster`, `GlobalModal` 등을 구성합니다.
- **`_components/`**: 해당 라우트에서만 쓰는 컴포넌트를 둡니다.
- **`app/_styles/globals.css`**: Tailwind·테마 변수·유틸 클래스(`page-container` 등).
- **`app/api/`**: 브라우저가 호출하는 HTTP 경로입니다. 예: `app/api/auth/login/route.ts` → `POST /api/auth/login`.

### `src/app/api` (BFF 엔드포인트)

- Route Handler에서 `src/libs/apiHandler.ts` 의 `baseHandler`로 메서드·백엔드 경로를 넘겨 프록시합니다.
- 필요하면 핸들러만 별도 파일로 분리한 뒤 `route.ts`에서 re-export 해도 됩니다. (현재 저장소는 `app/api` 아래에 구현을 두는 형태입니다.)

`baseHandler`는 쿠키·쿼리·JSON 본문을 넘기고 `serverApi`로 `NEXT_PUBLIC_API_SERVER_URL` 기준 백엔드 요청을 보냅니다.

### `src/libs`

- **`axios.ts`**: `api`는 `baseURL: '/api'` (브라우저 → Next BFF). `serverApi`는 서버에서 실제 백엔드로 호출할 때 사용합니다.
- **`apiHandler.ts`**: Route Handler용 `baseHandler`.
- **`utils.ts`**: `cn()` 등 공용 유틸.

### `src/services`

- 화면·훅에서 쓰는 **클라이언트용 API 함수**와 타입을 도메인 단위로 둡니다.
- **`*.type.ts`**: 요청/응답 DTO.
- **`*.api.ts`**: `// ! [GET] 설명` 주석과 `req*` 접두어 함수, `async/await` + `response.data` 패턴을 권장합니다.
- `api`의 `baseURL`이 `/api` 이므로 경로는 **`auth/login` 처럼 앞에 슬래시 없이** 적으면 요청 URL은 `/api/auth/login` 이 됩니다.

### `src/hooks`

- 클라이언트 전용(`'use client'`). `useMutation` / `useQuery` 로 `src/services` 의 함수를 감싼 훅을 둡니다.
- 반응형·사이드바 등에는 `useResponsive` 등을 사용합니다.

### `src/stores`

- Zustand 스토어(예: 모달, 예제 스토어). 클라이언트 전역 상태를 둡니다.

### `src/components`

- **`layout/`**: 헤더·푸터·사이드바·테마·React Query Provider.
- **`common/`**: `GlobalModal`, `DynamicConfirmModal` 등 앱 전역 UI.
- **`ui/`**: shadcn 컴포넌트. 추가는 `npx shadcn@latest add …` 로 진행합니다.

## 요청 흐름 요약

```text
브라우저  →  axios(api)  →  /api/... (Next Route Handler)  →  baseHandler / serverApi  →  실제 백엔드
```

클라이언트는 **환경에 백엔드 URL을 직접 넣지 않고** `/api` 아래만 호출하도록 맞추면, 쿠키·토큰 갱신 등은 `apiHandler` 한쪽에서 처리하기 쉽습니다.

## 참고

- Next.js 문서: [https://nextjs.org/docs](https://nextjs.org/docs)
- TanStack Query 문서: [https://tanstack.com/query/latest](https://tanstack.com/query/latest)
