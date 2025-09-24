export default function Resume() {
  return (
    <div className="min-h-screen bg-gray-200 text-black font-mono leading-relaxed">
      {/* Header */}
      <div className="flex justify-between items-start p-8 pb-16">
        <h1 className="text-7xl font-bold tracking-tight">Portfolio</h1>
        <a
          href="/"
          className="text-sm underline hover:no-underline transition-all font-medium"
        >
          / HOME
        </a>
      </div>

      {/* Personal Info Section */}
      <div className="px-8 pb-8">
        <div className="grid grid-cols-4 gap-8 border-b border-black pb-4">
          <div>
            <h2 className="text-sm font-bold mb-3 tracking-wide">ID /</h2>
            <div className="text-sm leading-relaxed">
              <div className="font-bold">조연경</div>
              <div className="text-gray-600">1997.01.22</div>
            </div>
          </div>
          <div>
            <h2 className="text-sm font-bold mb-3 tracking-wide">POSITION /</h2>
            <div className="text-sm font-medium">Frontend Developer</div>
          </div>
          <div>
            <h2 className="text-sm font-bold mb-3 tracking-wide">Github /</h2>
            <div className="text-sm">
              <a
                href="https://github.com/yg5057"
                className="underline hover:no-underline transition-all"
              >
                https://github.com/yg5057
              </a>
            </div>
          </div>
          <div>
            <h2 className="text-sm font-bold mb-3 tracking-wide">CONTACT /</h2>
            <div className="text-sm">
              <a
                href="mailto:yg5057gmail@naver.com"
                className="underline hover:no-underline transition-all"
              >
                yg5057gmail@naver.com
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Work Experience  - 구름_크레마*/}
      <div className="px-8 pb-8">
        <div className="grid grid-cols-4 gap-8 border-b border-black pb-8">
          <div>
            <h2 className="text-xl font-bold underline mb-3 tracking-tight">
              Crema
            </h2>
            <div className="text-sm leading-relaxed">
              <div className="font-medium">Frontend Developer</div>
              <div className="text-gray-600">goorm Side Project</div>
              <div className="mt-3 font-medium">2025.08 - 2025.09</div>
            </div>
          </div>
          <div className="col-span-3">
            <div className="mb-6">
              <div className="font-bold mb-2 text-base">
                주니어 현직자와 구직자가 1:1 화상 멘토링(커피챗)을 진행할 수
                있는 웹 서비스
              </div>
              <div className="text-sm mb-3 text-gray-600 font-medium flex gap-3">
                <a
                  href="https://github.com/Coffee-Commit/Crema_Frontend"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="no-underline hover:text-black transition-colors"
                >
                  GitHub
                </a>
                <span>|</span>
                <a
                  href="https://youtu.be/Mw2rVH66TLg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="no-underline hover:text-black transition-colors"
                >
                  시연영상
                </a>
              </div>
              <div className="text-sm mb-4 leading-relaxed">
                - Google·Kakao OAuth2 소셜 로그인, HttpOnly 쿠키 기반 인증,
                Zustand persist로 세션 유지 및 상태 관리 구현
              </div>
              <div className="text-sm mb-4 leading-relaxed">
                - 선배/후배 권한에 따라 화면·로직 분기,
                예약(신청·승인·거절·취소)과 후기(작성·수정·삭제·별점) 모듈 개발
              </div>
              <div className="text-sm mb-4 leading-relaxed">
                - PD와 협업해 디자인 시스템을 정의하해 Tailwind 기반 전역
                스타일을(Global.css, utilities.css)을 적용.
              </div>
              <div className="flex gap-2 flex-wrap">
                <span className="px-3 py-1 bg-gray-300 text-xs font-medium rounded-sm">
                  #React
                </span>
                <span className="px-3 py-1 bg-gray-300 text-xs font-medium rounded-sm">
                  # Next.js
                </span>
                <span className="px-3 py-1 bg-gray-300 text-xs font-medium rounded-sm">
                  #TypeScript
                </span>
                <span className="px-3 py-1 bg-gray-300 text-xs font-medium rounded-sm">
                  #Tailwind CSS
                </span>
                <span className="px-3 py-1 bg-gray-300 text-xs font-medium rounded-sm">
                  #Zustand
                </span>
                <span className="px-3 py-1 bg-gray-300 text-xs font-medium rounded-sm">
                  #OpenVidu
                </span>
                <span className="px-3 py-1 bg-gray-300 text-xs font-medium rounded-sm">
                  #Figma
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Work Experience  - 구름_북적북적*/}
      <div className="px-8 pb-8">
        <div className="grid grid-cols-4 gap-8 border-b border-black pb-8">
          <div>
            <h2 className="text-xl font-bold underline mb-3 tracking-tight">
              Book적Book적
            </h2>
            <div className="text-sm leading-relaxed">
              <div className="font-medium">Frontend Developer</div>
              <div className="text-gray-600">goorm Side Project</div>
              <div className="mt-3 font-medium">2025.06 - 2025.07</div>
            </div>
          </div>
          <div className="col-span-3">
            <div className="mb-6">
              <div className="font-bold mb-2 text-base">
                독서 이력 관리 웹 애플리케이션 서비스
              </div>
              <div className="text-sm mb-3 text-gray-600 font-medium flex gap-3">
                <a
                  href="https://github.com/DEEPDIVE-BookJuck-BookJuck/BookJuck-BookJuck"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="no-underline hover:text-black transition-colors"
                >
                  GitHub
                </a>
                <span>|</span>
                <a
                  href="https://www.youtube.com/watch?v=zBvSCgmZfVY&feature=youtu.be"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="no-underline hover:text-black transition-colors"
                >
                  시연영상
                </a>
              </div>
              <div className="text-sm mb-2 leading-relaxed">
                - 독서 기록 관리, 베스트셀러 검색, 독후감 작성까지 지원하는
                웹앱.
              </div>
              <div className="text-sm mb-2 leading-relaxed">
                - 팀 기획·Git Flow 브랜치 전략·디자인 시스템 도입 주도
              </div>
              <div className="text-sm mb-2 leading-relaxed">
                - 스켈레톤 UI, 로딩·에러·Empty state 처리로 UX 고도화
              </div>
              <div className="text-sm mb-2 leading-relaxed">
                - 내 서재, 독후감 페이지 화면 및 기능 개발
              </div>
              <div className="text-sm mb-2 leading-relaxed">
                - 태그 입력 시 IME 조합 오류 및 중복 입력 문제를 해결하고, 무한
                스크롤 초기화 버그를 offset ref 관리로 개선
              </div>
              <div className="flex gap-2 flex-wrap">
                <span className="px-3 py-1 bg-gray-300 text-xs font-medium rounded-sm">
                  #React
                </span>
                <span className="px-3 py-1 bg-gray-300 text-xs font-medium rounded-sm">
                  # Next.js
                </span>
                <span className="px-3 py-1 bg-gray-300 text-xs font-medium rounded-sm">
                  #TypeScript
                </span>
                <span className="px-3 py-1 bg-gray-300 text-xs font-medium rounded-sm">
                  #Tailwind CSS
                </span>
                <span className="px-3 py-1 bg-gray-300 text-xs font-medium rounded-sm">
                  #Zustand
                </span>
                <span className="px-3 py-1 bg-gray-300 text-xs font-medium rounded-sm">
                  #알라딘 Open API
                </span>
                <span className="px-3 py-1 bg-gray-300 text-xs font-medium rounded-sm">
                  #Figma
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Work Experience - 스페이스플래닝 */}
      <div className="px-8 pb-8">
        <div className="grid grid-cols-4 gap-8 pb-8">
          <div>
            <h2 className="text-xl font-bold underline mb-3 tracking-tight">
              스페이스플래닝(주)
            </h2>
            <div className="text-sm leading-relaxed">
              <div className="font-medium">Frontend Developer</div>
              <div className="text-gray-600">Dev Team</div>
              <div className="mt-3 font-medium">2023.07 - 2024.12</div>
            </div>
          </div>
          <div className="col-span-3">
            <div className="mb-8">
              <div className="font-bold mb-2 text-base">
                반려동물 합법 장례식장 정보 제공 서비스
              </div>
              <div className="text-sm mb-3 text-gray-600 font-medium">
                <a
                  href="https://funeral-map.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className=" no-underline hover:text-black"
                >
                  demo
                </a>
              </div>
              <div className="text-sm mb-2 leading-relaxed">
                - 전국 합법 반려동물 장례식장 위치와 경로 탐색을 제공하는 지도
                기반 서비스
              </div>
              <div className="text-sm mb-2 leading-relaxed">
                - Kakao Map API로 장례식장 위치 마커 시각화, Kakao Navi API로
                사용자 입력 주소 → 장례식장까지의 경로·거리·소요 시간 계산
              </div>
              <div className="text-sm mb-2 leading-relaxed">
                - PC·모바일 대응 반응형 UI 설계, 지도 줌/드래그 시 발생하는 성능
                저하를 옵션 및 상태 업데이트 최소화로 개선
              </div>
              <div className="text-sm mb-4 leading-relaxed">
                - 로딩·에러·Empty state 처리 UI를 구성하여 다양한 상황에서도
                안정적인 사용자 경험 제공
              </div>
              <div className="flex gap-2 flex-wrap">
                <span className="px-3 py-1 bg-gray-300 text-xs font-medium rounded-sm">
                  #React
                </span>
                <span className="px-3 py-1 bg-gray-300 text-xs font-medium rounded-sm">
                  #JavaScript
                </span>
                <span className="px-3 py-1 bg-gray-300 text-xs font-medium rounded-sm">
                  #styled-components
                </span>
                <span className="px-3 py-1 bg-gray-300 text-xs font-medium rounded-sm">
                  #Kakao Map API
                </span>
                <span className="px-3 py-1 bg-gray-300 text-xs font-medium rounded-sm">
                  #Kakao Navi API
                </span>
                <span className="px-3 py-1 bg-gray-300 text-xs font-medium rounded-sm">
                  #Figma
                </span>
              </div>
            </div>

            <div className="mb-6">
              <div className="font-bold mb-2 text-base">
                마케팅 랜딩페이지 개발
              </div>
              {/* <div className="text-sm mb-3 text-gray-600 font-medium">
                <a
                  href="https://funeral-map.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className=" no-underline hover:text-black"
                >
                  demo
                </a>
              </div> */}
              <div className="text-sm mb-2 leading-relaxed">
                - 마케팅 목적의 랜딩페이지 6종을 디자인부터 개발까지 전담
              </div>
              <div className="text-sm mb-2 leading-relaxed">
                - Hero, CTA, FAQ, 카드 리스트 등 공통 UI 컴포넌트를 재사용
                가능하게 설계하여 제작 효율성과 유지보수성을 높임
              </div>
              <div className="text-sm mb-2 leading-relaxed">
                - 사내 디자인 시스템을 도입해 전역 스타일(Global 스타일,
                utilities.css)로 적용, 브랜딩 일관성 확보
              </div>
              <div className="text-sm mb-2 leading-relaxed">
                - Grid/Flex 기반 반응형 레이아웃으로 PC·Tablet·Mobile 환경 지원
              </div>
              <div className="text-sm mb-4 leading-relaxed">
                - Google Tag Manager 연동으로 CTA 클릭, 스크롤 이벤트 등 주요
                사용자 행동 데이터를 추적할 수 있도록 구현
              </div>
              <div className="flex gap-2 flex-wrap">
                <span className="px-3 py-1 bg-gray-300 text-xs font-medium rounded-sm">
                  #React
                </span>
                <span className="px-3 py-1 bg-gray-300 text-xs font-medium rounded-sm">
                  #JavaScript
                </span>
                <span className="px-3 py-1 bg-gray-300 text-xs font-medium rounded-sm">
                  #styled-components
                </span>
                <span className="px-3 py-1 bg-gray-300 text-xs font-medium rounded-sm">
                  #Figma
                </span>
                <span className="px-3 py-1 bg-gray-300 text-xs font-medium rounded-sm">
                  #Google Tag Manager
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
