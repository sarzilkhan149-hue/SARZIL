import { SERVICES } from '../data/portfolio';

export function Services() {
  return (
    <section className="pb-[90px] pt-0" id="services">
      <div className="mx-auto max-w-[1160px] px-6">
        <h2 className="mb-3 text-[clamp(44px,7vw,84px)]">
          What I <span className="text-accent">do</span>
        </h2>
        <p className="mb-[44px] mt-0 max-w-[520px] text-mut">
          Everything you need to design, publish and promote your brand.
        </p>

        <div className="grid grid-cols-1 gap-4 min-[861px]:grid-cols-3">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className={
                service.highlighted
                  ? 'rounded-tl-[6px] rounded-tr-[26px] rounded-br-[6px] rounded-bl-[26px] border border-accent bg-accent p-[28px] transition-[border-color,transform] duration-200 hover:-translate-y-1'
                  : 'rounded-tl-[6px] rounded-tr-[26px] rounded-br-[6px] rounded-bl-[26px] border border-line bg-panel p-[28px] transition-[border-color,transform] duration-200 hover:-translate-y-1 hover:border-accent'
              }
            >
              <div
                className={
                  service.highlighted
                    ? 'mb-[18px] grid h-[44px] w-[44px] place-items-center rounded-full bg-white/20 text-[20px]'
                    : 'mb-[18px] grid h-[44px] w-[44px] place-items-center rounded-full bg-icon-bg text-[20px]'
                }
              >
                {service.icon}
              </div>
              <h3 className="mb-[10px] text-[30px]">{service.title}</h3>
              <p
                className={
                  service.highlighted
                    ? 'm-0 text-[14px] text-[#ffeeee]'
                    : 'm-0 text-[14px] text-mut'
                }
              >
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
