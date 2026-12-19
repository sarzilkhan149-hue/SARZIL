import { PROCESS_STEPS } from '../data/portfolio';

export function Process() {
  return (
    <section className="pb-[90px] pt-0" id="process">
      <div className="mx-auto max-w-[1160px] px-6">
        <h2 className="mb-3 text-[clamp(44px,7vw,84px)]">
          How I <span className="text-accent">work</span>
        </h2>
        <p className="mb-[44px] mt-0 max-w-[520px] text-mut">
          A simple process that keeps projects moving.
        </p>

        <div className="grid grid-cols-2 gap-x-0 gap-y-[30px] min-[861px]:grid-cols-4 min-[861px]:gap-y-0">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.id}
              className="relative border-t-2 border-line pr-[22px] pt-[22px]"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 top-[-6px] h-[10px] w-[10px] rounded-full bg-accent"
              />
              <h3 className="mb-2 text-[30px]">
                <span className="text-accent">{step.number}. </span>
                {step.title}
              </h3>
              <p className="m-0 text-[14px] text-mut">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
