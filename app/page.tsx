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
            <div className="text-sm mb-6 leading-relaxed text-gray-800">
              토스 내 180개 이상의 서비스에서 사용하는 디자인 시스템 TDS를
              유지보수하고 있습니다. 그 중에서도 주로 React Native, React
              환경에서 동작하는 인터렉션 라이브러리를 다루고 있습니다.
            </div>

            <div className="mb-6">
              <div className="font-bold mb-2 text-base">나만의 넘겨리 찾기</div>
              <div className="text-sm mb-3 text-gray-600 font-medium">
                2024.11 - 2024.12
              </div>
              <div className="text-sm mb-2 leading-relaxed">
                - 심플리시 플루우 및 드래그/스와이프 인터렉션 구현
              </div>
              <div className="text-sm mb-4 leading-relaxed">
                - 창작장애인/시각장애인 접근성 대응
              </div>
              <div className="flex gap-2 flex-wrap">
                <span className="px-3 py-1 bg-gray-200 text-xs font-medium rounded-sm">
                  #React
                </span>
                <span className="px-3 py-1 bg-gray-200 text-xs font-medium rounded-sm">
                  #TypeScript
                </span>
                <span className="px-3 py-1 bg-gray-200 text-xs font-medium rounded-sm">
                  #A11y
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
            <div className="text-sm mb-6 leading-relaxed text-gray-800">
              토스 내 180개 이상의 서비스에서 사용하는 디자인 시스템 TDS를
              유지보수하고 있습니다. 그 중에서도 주로 React Native, React
              환경에서 동작하는 인터렉션 라이브러리를 다루고 있습니다.
            </div>

            <div className="mb-6">
              <div className="font-bold mb-2 text-base">나만의 넘겨리 찾기</div>
              <div className="text-sm mb-3 text-gray-600 font-medium">
                2024.11 - 2024.12
              </div>
              <div className="text-sm mb-2 leading-relaxed">
                - 심플리시 플루우 및 드래그/스와이프 인터렉션 구현
              </div>
              <div className="text-sm mb-4 leading-relaxed">
                - 창작장애인/시각장애인 접근성 대응
              </div>
              <div className="flex gap-2 flex-wrap">
                <span className="px-3 py-1 bg-gray-200 text-xs font-medium rounded-sm">
                  #React
                </span>
                <span className="px-3 py-1 bg-gray-200 text-xs font-medium rounded-sm">
                  #TypeScript
                </span>
                <span className="px-3 py-1 bg-gray-200 text-xs font-medium rounded-sm">
                  #A11y
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Work Experience - 스페이스플래닝 */}
      <div className="px-8 pb-8">
        <div className="grid grid-cols-4 gap-8 border-b border-black pb-8">
          <div>
            <h2 className="text-xl font-bold mb-3 tracking-tight">
              스페이스플래닝(주)
            </h2>
            <div className="text-sm leading-relaxed">
              <div className="font-medium">Frontend Developer</div>
              <div className="text-gray-600">Dev Team</div>
              <div className="mt-3 font-medium">2023.07 - 2024.12</div>
            </div>
          </div>
          <div className="col-span-3">
            <div className="text-sm mb-6 leading-relaxed text-gray-800">
              토스 내 180개 이상의 서비스에서 사용하는 디자인 시스템 TDS를
              유지보수하고 있습니다. 그 중에서도 주로 React Native, React
              환경에서 동작하는 인터렉션 라이브러리를 다루고 있습니다.
            </div>

            <div className="mb-8">
              <div className="font-bold mb-2 text-base">
                인터렉션 라이브러리 관리
              </div>
              <div className="text-sm mb-3 text-gray-600 font-medium">
                2024.05 - Present
              </div>
              <div className="text-sm mb-2 leading-relaxed">
                - 인터렉션 라이브러리 Rally와 다양한 인터렉션 컴포넌트를 React
                Native와 React 환경에서 구현 및 유지보수
              </div>
              <div className="text-sm mb-2 leading-relaxed">
                - 인터렉션 스펙을 코드로 재구현하는 스크립트 작업
              </div>
              <div className="text-sm mb-2 leading-relaxed">
                - 라이브러리 문서화 작업 및 검수
              </div>
              <div className="text-sm mb-4 leading-relaxed">
                - 어시스턴트 제품 연결 진행
              </div>
              <div className="flex gap-2 flex-wrap">
                <span className="px-3 py-1 bg-gray-200 text-xs font-medium rounded-sm">
                  #React Native
                </span>
                <span className="px-3 py-1 bg-gray-200 text-xs font-medium rounded-sm">
                  #React
                </span>
                <span className="px-3 py-1 bg-gray-200 text-xs font-medium rounded-sm">
                  #TypeScript
                </span>
                <span className="px-3 py-1 bg-gray-200 text-xs font-medium rounded-sm">
                  #Design System
                </span>
              </div>
            </div>

            <div className="mb-8">
              <div className="font-bold mb-2 text-base">
                Simplicity Season 4
              </div>
              <div className="text-sm mb-3 text-gray-600 font-medium">
                2025.02 - 2025.05
              </div>
              <div className="text-sm mb-2 leading-relaxed">
                - 심플리시 인터렉션 구현
              </div>
              <div className="text-sm mb-2 leading-relaxed">
                - 인터렉션 효율을 고속화할 재사용 가능한 구성 요소 작업
              </div>
              <div className="text-sm mb-2 leading-relaxed">
                - Mobile Safari, Samsung Internet 등 다양한 브라우저 대응
              </div>
              <div className="text-sm mb-4 leading-relaxed">
                - 예외 로드 최적화 작업 및 렌더링 속도 저하 개선
              </div>
              <div className="flex gap-2 flex-wrap">
                <span className="px-3 py-1 bg-gray-200 text-xs font-medium rounded-sm">
                  #React
                </span>
                <span className="px-3 py-1 bg-gray-200 text-xs font-medium rounded-sm">
                  #TypeScript
                </span>
              </div>
            </div>

            <div className="mb-6">
              <div className="font-bold mb-2 text-base">나만의 넘겨리 찾기</div>
              <div className="text-sm mb-3 text-gray-600 font-medium">
                2024.11 - 2024.12
              </div>
              <div className="text-sm mb-2 leading-relaxed">
                - 심플리시 플루우 및 드래그/스와이프 인터렉션 구현
              </div>
              <div className="text-sm mb-4 leading-relaxed">
                - 창작장애인/시각장애인 접근성 대응
              </div>
              <div className="flex gap-2 flex-wrap">
                <span className="px-3 py-1 bg-gray-200 text-xs font-medium rounded-sm">
                  #React
                </span>
                <span className="px-3 py-1 bg-gray-200 text-xs font-medium rounded-sm">
                  #TypeScript
                </span>
                <span className="px-3 py-1 bg-gray-200 text-xs font-medium rounded-sm">
                  #A11y
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
