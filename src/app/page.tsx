import { Hero } from '@/components/sections/Hero';
import { Container } from '@/components/layout/Container';

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Placeholder: 추후 섹션들이 추가될 자리 */}
      <section className="section">
        <Container>
          <div className="max-w-3xl">
            <span className="eyebrow eyebrow-normal mb-5">Why AdO Connected</span>
            <h2 className="text-display-md md:text-display-lg text-balance text-navy-800">
              의료의 본질에 기반한
              <br />
              <span className="text-gradient-teal">
                전략적 헬스케어
                <br />
                파트너십
              </span>
            </h2>
            <p className="mt-6 text-body-lg text-text-body text-pretty max-w-2xl">
              AdO Connected는 임상 인사이트와 데이터 기반의 컨설팅을 통해
              병원, 제약, 디지털 헬스케어 기업이 다음 단계로 나아갈 수 있도록 연결합니다.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
