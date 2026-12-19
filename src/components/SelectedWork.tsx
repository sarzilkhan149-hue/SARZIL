import { PROJECTS } from '../data/portfolio';

export function SelectedWork() {
  return (
    <section className="pb-[90px] pt-0" id="work">
      <div className="mx-auto max-w-[1160px] px-6">
        <h2 className="mb-3 text-[clamp(44px,7vw,84px)]">
          Selected <span className="text-accent">work</span>
        </h2>
        <p className="mb-[44px] mt-0 max-w-[520px] text-mut">A few project types I take on.</p>

        <div className="grid grid-cols-1 gap-4 min-[861px]:grid-cols-3">
          {PROJECTS.map((project) => (
            <a
              key={project.id}
              href="#contact"
              className="group block text-inherit no-underline"
            >
              <div
                className={`${project.thumbClass} relative flex aspect-[4/5] items-end overflow-hidden rounded-[16px] border border-line p-[18px] transition-colors duration-200 group-hover:border-accent`}
              >
                <span className="relative rounded-[6px] bg-bg px-3 py-1 font-display text-[34px] font-black uppercase">
                  {project.label}
                </span>
              </div>
              <p className="mx-[2px] mb-0 mt-3 text-[14px] text-mut">
                <b className="text-tx">{project.title}</b> – {project.category}
              </p>
            </a>
          ))}
        </div>

        <p className="mb-0 mt-5 text-[13px] text-mut">
          These are sample project cards. Replace them with your real work when you’re ready.
        </p>
      </div>
    </section>
  );
}
