import { OWNER, SKILLS, STATS } from '../data/portfolio';

export function About() {
  return (
    <section className="py-[90px]" id="about">
      <div className="mx-auto max-w-[1160px] px-6">
        <div className="grid grid-cols-1 gap-[50px] min-[861px]:grid-cols-2">
          <div>
            <h2 className="mb-3 text-[clamp(44px,7vw,84px)]">
              About <span className="text-accent">me</span>
            </h2>
            <p className="mb-4 mt-0 text-mut">
              I’m Sarzil, a graphic designer and content creator from Bangladesh. I turn ideas into
              clean designs, short videos and clear writing that fit a brand’s voice.
            </p>
            <p className="mb-4 mt-0 text-mut">
              Alongside my work, I’m studying BBA in Management. It helps me think about what a
              business needs, not just how a design looks.
            </p>
            <div className="mt-5 flex flex-wrap gap-[10px]">
              {SKILLS.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-line bg-panel px-4 py-2 text-[13px]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div className="rounded-[12px] border border-line border-l-[3px] border-l-accent bg-panel p-[22px]">
              <small className="font-bold text-accent-light">Education</small>
              <h3 className="my-[6px] text-[30px]">{OWNER.educationTitle}</h3>
              <p className="m-0 text-mut">{OWNER.educationStatus}</p>
            </div>

            <div className="mt-[30px] flex flex-wrap gap-10 border-t border-line pt-[26px]">
              {STATS.map((stat) => (
                <div key={stat.id}>
                  <h3 className="text-[54px] text-accent">{stat.value}</h3>
                  <p className="mt-[6px] mb-0 text-[13px] text-mut">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
