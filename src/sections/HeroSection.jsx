import GoldCta from '../components/GoldCta'

export default function HeroSection() {
  return (
    <section className="min-h-screen flex items-center bg-surface">
      <div className="mx-auto max-w-[1200px] px-8 w-full animate-fade-in-up">
        <div className="w-[60px] h-[2px] bg-gold mb-6" />

        <h1 className="display-text text-on-surface">
          Portfolio
        </h1>

        <p className="headline-text text-on-surface-variant mt-4">
          デジタルプロダクトデザイナー &amp; フルスタック開発者
        </p>

        <p className="body-text text-on-surface-variant mt-4 max-w-[600px]">
          AIとモダンWeb技術を活用し、複雑なデータを直感的に理解できるプロダクトを設計・開発しています。
        </p>

        <div className="flex gap-4 mt-8">
          <GoldCta href="#projects">プロジェクトを見る</GoldCta>
          <GoldCta href="#contact" variant="ghost">お問い合わせ</GoldCta>
        </div>
      </div>
    </section>
  )
}
