import { type FormEvent, useState } from 'react';
import { OWNER } from '../data/portfolio';
import { buildMailtoUrl, validateInquiry } from '../utils/contact';

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [mailtoHref, setMailtoHref] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateInquiry({ name, email, message });

    if (!validation.valid) {
      setError(validation.error ?? 'Please fill out all fields.');
      setMailtoHref('');
      return;
    }

    setError('');
    const url = buildMailtoUrl(OWNER.email, { name, email, message });
    setMailtoHref(url);
    window.location.href = url;
  };

  return (
    <section className="pb-[90px] pt-0" id="contact">
      <div className="mx-auto max-w-[1160px] px-6">
        <div className="contact-panel grid grid-cols-1 gap-[44px] rounded-[28px] border border-card-border px-[22px] py-[30px] min-[861px]:grid-cols-2 min-[861px]:p-[56px]">
          <div>
            <h2 className="mb-3 text-[clamp(50px,8vw,96px)]">
              Let’s work <span className="text-accent">together</span>
            </h2>
            <p className="mb-0 mt-4 text-contact-copy">
              I’m open to freelance and remote projects from anywhere in the world.
            </p>
            <ul className="mb-0 mt-7 list-none p-0">
              <li className="flex flex-wrap gap-[14px] border-t border-card-border py-[14px]">
                <small className="min-w-[70px] text-mut">Email</small>
                <a
                  className="text-inherit no-underline transition-colors hover:text-accent-light"
                  href={`mailto:${OWNER.email}`}
                >
                  {OWNER.email}
                </a>
              </li>
              <li className="flex flex-wrap gap-[14px] border-t border-card-border py-[14px]">
                <small className="min-w-[70px] text-mut">Phone</small>
                <a
                  className="text-inherit no-underline transition-colors hover:text-accent-light"
                  href={OWNER.phoneHref}
                >
                  {OWNER.phoneDisplay}
                </a>
              </li>
              <li className="flex flex-wrap gap-[14px] border-t border-card-border py-[14px]">
                <small className="min-w-[70px] text-mut">Location</small>
                <span>{OWNER.location}</span>
              </li>
            </ul>
          </div>

          <form
            id="f"
            onSubmit={handleSubmit}
            className="grid content-start gap-3"
          >
            <input
              id="n"
              type="text"
              placeholder="Your name"
              aria-label="Your name"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="w-full rounded-[12px] border border-card-border bg-black/35 px-4 py-[14px] font-sans text-tx placeholder:text-mut"
            />
            <input
              id="e"
              type="email"
              placeholder="Your email"
              aria-label="Your email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-[12px] border border-card-border bg-black/35 px-4 py-[14px] font-sans text-tx placeholder:text-mut"
            />
            <textarea
              id="m"
              placeholder="Tell me about your project"
              aria-label="Project details"
              required
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              className="min-h-[130px] w-full resize-y rounded-[12px] border border-card-border bg-black/35 px-4 py-[14px] font-sans text-tx placeholder:text-mut"
            />

            {error && (
              <p role="alert" className="m-0 text-[13px] font-medium text-accent-light">
                {error}
              </p>
            )}

            <button
              className="inline-block cursor-pointer rounded-full border-0 bg-accent px-[26px] py-[13px] text-[14px] font-bold text-white transition-colors hover:bg-accent-light"
              type="submit"
            >
              Send message
            </button>

            {mailtoHref && (
              <p role="status" className="m-0 text-[13px] text-contact-copy">
                Email draft ready.{' '}
                <a
                  href={mailtoHref}
                  className="font-bold text-accent-light underline underline-offset-2"
                >
                  Open email app
                </a>
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
