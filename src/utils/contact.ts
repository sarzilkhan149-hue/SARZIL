export interface ContactInquiry {
  name: string;
  email: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateInquiry(inquiry: ContactInquiry): ValidationResult {
  const name = inquiry.name.trim();
  const email = inquiry.email.trim();
  const message = inquiry.message.trim();

  if (!name) {
    return { valid: false, error: 'Please enter your name.' };
  }
  if (!email || !EMAIL_PATTERN.test(email)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  if (!message) {
    return { valid: false, error: 'Please tell me about your project.' };
  }

  return { valid: true };
}

export function buildMailtoUrl(recipient: string, inquiry: ContactInquiry): string {
  const name = inquiry.name.trim();
  const email = inquiry.email.trim();
  const message = inquiry.message.trim();

  const subject = encodeURIComponent(`Project inquiry from ${name}`);
  const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);

  return `mailto:${recipient}?subject=${subject}&body=${body}`;
}
