import { OWNER } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="border-t border-line py-7 text-[13px] text-mut">
      <div className="mx-auto flex max-w-[1160px] flex-wrap justify-between gap-2 px-6">
        <span>{OWNER.copyright}</span>
        <span>{OWNER.footerTagline}</span>
      </div>
    </footer>
  );
}
