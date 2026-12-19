import { NAV_LINKS, OWNER } from '../data/portfolio';

export function Navbar() {
  return (
    <nav className="sticky top-0 z-20 border-b border-line bg-bg/85 backdrop-blur-[10px]">
      <div className="mx-auto flex h-[60px] max-w-[1160px] items-center justify-between px-6">
        <a
          className="font-display text-[24px] font-black tracking-[1px] text-tx no-underline"
          href="#top"
        >
          {OWNER.brandLeft}
          <b className="text-accent">.</b>
          {OWNER.brandRight}
        </a>

        <ul className="m-0 hidden list-none gap-[26px] p-0 text-[14px] text-mut md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a className="text-inherit no-underline transition-colors hover:text-tx" href={link.href}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          className="inline-block rounded-full bg-accent px-5 py-2.5 text-[14px] font-bold text-white no-underline transition-colors hover:bg-accent-light min-[861px]:px-[26px] min-[861px]:py-[13px]"
          href="#contact"
        >
          Hire me
        </a>
      </div>
    </nav>
  );
}
