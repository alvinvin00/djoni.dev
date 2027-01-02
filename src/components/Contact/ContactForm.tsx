import {useEffect, useState} from 'react';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const initialForm = {name: '', email: '', message: '', company: ''};

const copy = {
  en: {
    command: 'send-message --to alvin',
    heading: 'Get in touch',
    intro:
      'Have a project in mind or just want to chat? Send me a message.',
    name: 'Name',
    namePlaceholder: 'Your name',
    email: 'Email',
    emailPlaceholder: 'your.email@example.com',
    message: 'Message',
    messagePlaceholder: 'Tell me about your project or idea...',
    send: 'send message',
    sending: 'sending…',
    sent: 'message sent',
    sentNote: "Thanks! I'll get back to you soon.",
    genericError: 'Could not send the message.',
    disclaimerTitle: 'Important Disclaimer',
    govNotice: 'Government Officials Notice',
    govBody:
      'Government Officials are barred from contacting me for Government projects for any reason.',
    stanceBody:
      'This is a principled stance regarding government corruption and ethical practices in the IT sector. I will not accept projects from government entities or officials.',
    learnMore: 'Learn more about the Amsal Sitepu case →',
    understand:
      "I understand and I'm not a government official",
    cancel: 'cancel',
    continue: 'continue',
  },
  id: {
    command: 'send-message --to alvin',
    heading: 'Hubungi saya',
    intro:
      'Punya ide proyek atau sekadar ingin ngobrol? Kirim pesan ke saya.',
    name: 'Nama',
    namePlaceholder: 'Nama kamu',
    email: 'Email',
    emailPlaceholder: 'email@contoh.com',
    message: 'Pesan',
    messagePlaceholder: 'Ceritakan proyek atau idemu...',
    send: 'kirim pesan',
    sending: 'mengirim…',
    sent: 'pesan terkirim ✓',
    sentNote: 'Terima kasih! Saya akan membalas secepatnya.',
    genericError: 'Pesan gagal dikirim.',
    disclaimerTitle: 'Disclaimer Penting',
    govNotice: 'Pemberitahuan untuk Pejabat Pemerintah',
    govBody:
      'Pejabat Pemerintah dilarang menghubungi saya untuk proyek pemerintah dengan alasan apa pun.',
    stanceBody:
      'Ini sikap berprinsip soal korupsi pemerintah dan praktik etis di sektor IT. Saya tidak menerima proyek dari entitas atau pejabat pemerintah.',
    learnMore: 'Pelajari kasus Amsal Sitepu →',
    understand: 'Saya paham dan saya bukan pejabat pemerintah',
    cancel: 'batal',
    continue: 'lanjut',
  },
} as const;

export function ContactForm({locale = 'en'}: {locale?: string}) {
  const t = copy[locale === 'id' ? 'id' : 'en'];
  const [opened, setOpened] = useState(false);
  const [disclaimerChecked, setDisclaimerChecked] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');
  const [pendingSubmit, setPendingSubmit] = useState(false);
  const [formData, setFormData] = useState(initialForm);

  useEffect(() => {
    if (!opened) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpened(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [opened]);

  const send = async () => {
    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          company: formData.company,
          disclaimerAccepted: disclaimerChecked,
        }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(data?.error ?? t.genericError);
      }
      setStatus('sent');
      setFormData(initialForm);
      setDisclaimerChecked(false);
    } catch (e) {
      setStatus('error');
      setError(e instanceof Error ? e.message : t.genericError);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    if (!disclaimerChecked) {
      setOpened(true);
      setPendingSubmit(true);
      return;
    }
    void send();
  };

  const acceptDisclaimer = () => {
    setOpened(false);
    if (pendingSubmit && disclaimerChecked) {
      setPendingSubmit(false);
      void send();
    } else {
      setPendingSubmit(false);
    }
  };

  const set =
    (key: keyof typeof initialForm) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setFormData({...formData, [key]: e.target.value});

  const labelClass = 'mb-2 block font-mono text-xs text-muted';
  const inputClass =
    'w-full rounded-md border border-line bg-inset px-3.5 py-2.5 text-sm text-fg placeholder-subtle outline-none transition-colors focus:border-accent';

  return (
    <section
      id="contact"
      className="mx-auto w-full max-w-6xl border-t border-line px-4 py-20 md:px-8"
    >
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="font-mono text-xs text-accent">
            <span className="text-subtle">$</span> {t.command}
          </p>
          <h2 className="mt-2 text-3xl font-semibold sm:text-4xl">{t.heading}</h2>
          <p className="mt-3 max-w-sm leading-relaxed text-muted">
            {t.intro}
          </p>
          <div className="mt-6 flex flex-wrap gap-2 font-mono text-xs text-muted">
            <span className="chip">
              <span className="text-accent">#</span> location: Indonesia
            </span>
            <span className="chip">
              <span className="text-accent">#</span> channel: email
            </span>
          </div>
        </div>

        <div className="win">
          <div className="win-bar">
            <span className="win-dot bg-[#ff5f57]"></span>
            <span className="win-dot bg-[#febc2e]"></span>
            <span className="win-dot bg-[#28c840]"></span>
            <span className="ml-3">compose — message.txt</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className={labelClass}>
                  {t.name}
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder={t.namePlaceholder}
                  value={formData.name}
                  onChange={set('name')}
                  required
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="email" className={labelClass}>
                  {t.email}
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder={t.emailPlaceholder}
                  value={formData.email}
                  onChange={set('email')}
                  required
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className={labelClass}>
                {t.message}
              </label>
              <textarea
                id="message"
                placeholder={t.messagePlaceholder}
                value={formData.message}
                onChange={set('message')}
                required
                rows={5}
                className={`${inputClass} resize-none`}
              />
            </div>

            {/* Honeypot: hidden from real users, catches naive bots */}
            <input
              type="text"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={formData.company}
              onChange={set('company')}
              className="hidden"
            />

            <button
              type="submit"
              disabled={status === 'sending' || status === 'sent'}
              className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 font-mono text-sm font-semibold text-accent-fg transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <span aria-hidden="true">$</span>
              {status === 'sending'
                ? t.sending
                : status === 'sent'
                  ? t.sent
                  : t.send}
            </button>

            {status === 'sent' && (
              <p
                role="status"
                className="font-mono text-sm text-accent"
              >
                {t.sentNote}
              </p>
            )}
            {status === 'error' && (
              <p role="alert" className="font-mono text-sm text-danger">
                {error}
              </p>
            )}
          </form>
        </div>
      </div>

      {/* Disclaimer modal */}
      {opened && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="disclaimer-title"
        >
          <button
            type="button"
            aria-label="Close disclaimer"
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setOpened(false)}
          />
          <div className="win relative w-full max-w-lg border-line-strong">
            <div className="win-bar">
              <span className="win-dot bg-[#ff5f57]"></span>
              <span className="win-dot bg-[#febc2e]"></span>
              <span className="win-dot bg-[#28c840]"></span>
              <span className="ml-3">disclaimer.md</span>
            </div>

            <div className="max-h-[70vh] space-y-4 overflow-y-auto p-6">
              <div className="flex items-center justify-between gap-4">
                <h3
                  id="disclaimer-title"
                  className="text-xl font-semibold text-fg"
                >
                  {t.disclaimerTitle}
                </h3>
                <button
                  type="button"
                  onClick={() => setOpened(false)}
                  className="font-mono text-xs text-subtle transition-colors hover:text-fg"
                >
                  [x]
                </button>
              </div>

              <div className="rounded-md border border-danger/40 bg-danger/10 p-4">
                <h4 className="mb-2 font-mono text-sm font-semibold text-danger">
                  {t.govNotice}
                </h4>
                <p className="text-sm leading-relaxed text-muted">
                  {t.govBody}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-muted">
                {t.stanceBody}
              </p>

              <a
                href="https://en.wikipedia.org/wiki/Amsal_Sitepu_case"
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline inline-block font-mono text-xs text-accent"
              >
                {t.learnMore}
              </a>

              <label className="flex cursor-pointer items-start gap-3 pt-1">
                <input
                  type="checkbox"
                  checked={disclaimerChecked}
                  onChange={(e) => setDisclaimerChecked(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[var(--accent)]"
                />
                <span className="text-sm text-fg">{t.understand}</span>
              </label>
            </div>

            <div className="flex justify-end gap-3 border-t border-line bg-inset px-6 py-4">
              <button
                type="button"
                onClick={() => setOpened(false)}
                className="rounded-md px-4 py-2 font-mono text-sm text-muted transition-colors hover:text-fg"
              >
                {t.cancel}
              </button>
              <button
                type="button"
                onClick={acceptDisclaimer}
                disabled={!disclaimerChecked}
                className="rounded-md bg-accent px-4 py-2 font-mono text-sm font-semibold text-accent-fg transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {t.continue}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
