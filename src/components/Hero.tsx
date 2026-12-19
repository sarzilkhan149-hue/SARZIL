import portraitImg from '../assets/sarzil-portrait.jpg';
import { OWNER } from '../data/portfolio';

export function Hero() {
  return (
    <header
      className="hero-bg relative overflow-hidden pt-11 min-[861px]:pt-[70px]"
      id="top"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[10px] left-1/2 -translate-x-1/2 whitespace-nowrap font-display text-[clamp(150px,30vw,420px)] font-black leading-[0.85] tracking-[-2px] text-hero-watermark"
      >
        CREATE
      </div>

      <div className="relative mx-auto grid max-w-[1160px] grid-cols-1 items-end gap-5 px-6 min-[861px]:grid-cols-[1.1fr_0.9fr]">
        <div className="pb-[10px] min-[861px]:pb-[70px]">
          <p className="mb-[14px] mt-0 font-bold text-accent-light">Hi, I’m</p>
          <h1 className="text-[clamp(70px,12vw,150px)]">
            {OWNER.firstName}
            <br />
            <span className="text-accent">{OWNER.lastName}</span>
          </h1>
          <p className="mb-[10px] mt-[22px] text-[20px] font-bold">{OWNER.role}</p>
          <p className="mb-[28px] mt-0 max-w-[440px] text-mut">{OWNER.heroSummary}</p>
          <div className="flex flex-wrap gap-3">
            <a
              className="inline-block cursor-pointer rounded-full border-0 bg-accent px-[26px] py-[13px] text-[14px] font-bold text-white no-underline transition-colors hover:bg-accent-light"
              href="#contact"
            >
              Start a project
            </a>
            <a
              className="inline-block cursor-pointer rounded-full border border-line bg-transparent px-[26px] py-[13px] text-[14px] font-bold text-tx no-underline transition-colors hover:border-accent"
              href="#work"
            >
              See my work
            </a>
          </div>
        </div>

        <div className="relative self-end">
          <img
            src={portraitImg}
            alt="Portrait of Sarzil Khan in a black blazer"
            width={640}
            height={853}
            className="portrait-mask mx-auto block w-full max-w-[440px] rounded-t-[220px] border border-card-border min-[861px]:ml-auto min-[861px]:mr-0"
          />
          <div className="mt-3 mb-5 grid grid-cols-2 gap-3 min-[861px]:m-0 min-[861px]:block">
            <div className="rounded-[14px] border border-line bg-panel px-[14px] py-[10px] text-[13px] shadow-[0_10px_30px_rgba(0,0,0,0.5)] min-[861px]:absolute min-[861px]:left-[-10px] min-[861px]:top-[30%]">
              <b className="block text-[12px] text-accent-light">Open for work</b>
              Remote, worldwide
            </div>
            <div className="rounded-[14px] border border-line bg-panel px-[14px] py-[10px] text-[13px] shadow-[0_10px_30px_rgba(0,0,0,0.5)] min-[861px]:absolute min-[861px]:right-[-6px] min-[861px]:top-[12%]">
              <b className="block text-[12px] text-accent-light">Studying</b>
              {OWNER.educationTitle}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
