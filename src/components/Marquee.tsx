import { SKILLS } from '../data/portfolio';

export function Marquee() {
  const repeatedSkills = [...SKILLS, ...SKILLS];

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden whitespace-nowrap bg-accent py-[14px]"
    >
      <div className="marquee-track font-display text-[26px] font-extrabold uppercase">
        {repeatedSkills.map((skill, index) => (
          <span key={`${skill}-${index}`}>
            <span className="mx-[22px]">{skill}</span>
            <span className="mx-[22px]">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
