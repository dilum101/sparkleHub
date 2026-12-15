import { ArrowRight, Camera, CheckCircle, Clapperboard, Images, Loader2 } from 'lucide-react';
import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { sendEnquiry } from '../../lib/sendEnquiry';
import { PHOTO_CONTACT, PHOTO_SERVICES } from './data';
import { Corners } from './graphics';

/**
 * PRIMEORA Studios "Session enquiry" — sends exactly like the cleaning quote
 * form: EmailJS notification to PRIMEORA + auto-reply to the customer.
 *
 * Same EmailJS templates as cleaning (VITE_EMAILJS_TEMPLATE_ID and
 * VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID). The Studios wording ({{business}},
 * {{intro}}, …) is filled in by sendEnquiry('studios', …) in src/lib/sendEnquiry.ts.
 */
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const AUTOREPLY_ID = import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID;

const SERVICES = [
  { v: 'Videography', Icon: Clapperboard },
  { v: 'Photography', Icon: Camera },
  { v: 'Photo + Video', Icon: Images },
] as const;

const EMPTY = { name: '', email: '', phone: '', service: '', type: '', suburb: '', date: '', message: '' };
type Form = typeof EMPTY;
type Errors = Partial<Record<keyof Form, string>>;

function validate(f: Form): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = 'Please enter your name.';
  if (!f.phone.trim()) e.phone = 'Please enter your phone number.';
  if (!f.email.trim()) e.email = 'Please enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = 'Please enter a valid email.';
  if (!f.service) e.service = 'Please choose photo, video or both.';
  if (!f.type) e.type = 'Please select a session type.';
  if (!f.suburb.trim()) e.suburb = 'Please enter the suburb or location.';
  if (!f.message.trim()) e.message = 'Please tell us a little about your shoot.';
  return e;
}

const field = (err?: string) =>
  `w-full rounded-xl bg-white/[0.06] border px-4 py-3 text-white placeholder:text-white/[0.35] focus:outline-none focus:ring-2 transition [color-scheme:dark] ${
    err ? 'border-red-400/80 focus:border-red-400 focus:ring-red-400/30' : 'border-white/[0.15] focus:border-[#00b5be] focus:ring-[#00b5be]/30'
  }`;
const label = 'ph-mono block text-[10px] uppercase tracking-[0.2em] text-white/[0.55] mb-2';
const Err = ({ msg }: { msg?: string }) => (msg ? <p className="mt-1.5 text-xs text-red-300">{msg}</p> : null);

export function StudiosEnquiryForm({ presetService, presetPackage }: { presetService: string; presetPackage: string }) {
  const initial = (): Form => ({
    ...EMPTY,
    service: presetService,
    message: presetPackage ? `I’m interested in the ${presetPackage} package.\n\n` : '',
  });
  const [form, setForm] = useState<Form>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  // Re-validate live once the visitor has tried to submit (same as cleaning).
  useEffect(() => {
    if (touched) setErrors(validate(form));
  }, [form, touched]);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setTouched(true);
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    setStatus('sending');
    // Same variable names as the cleaning templates, so they work unchanged.
    const payload = {
      from_name: form.name,
      from_email: form.email,
      phone: form.phone,
      service_type: `${form.service} — ${form.type}`,
      suburb: form.suburb,
      preferred_date: form.date || 'Flexible',
      message: form.message,
    };
    try {
      // Notification to PRIMEORA, then the customer auto-reply (spaced out for EmailJS's rate limit).
      await sendEnquiry('studios', payload, { notify: TEMPLATE_ID, autoReply: AUTOREPLY_ID });
      setStatus('success');
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus('error');
    }
  };

  const shell =
    'lg:col-span-7 relative rounded-[2rem] border border-white/[0.15] bg-white/[0.04] backdrop-blur-xl p-7 sm:p-10 shadow-[0_40px_120px_-30px_rgba(0,181,190,0.35)]';

  if (status === 'success') {
    return (
      <div className={`${shell} flex flex-col items-center justify-center text-center min-h-[520px]`}>
        <Corners />
        <span className="grid place-items-center w-16 h-16 rounded-full bg-[#00b5be]/20 border border-[#00b5be]/40 animate-bounce">
          <CheckCircle className="w-8 h-8 text-[#00b5be]" />
        </span>
        <h2 className="mt-5 font-heading font-extrabold text-2xl text-white">Enquiry sent!</h2>
        <p className="mt-2 max-w-sm text-white/[0.65]">
          Thanks {form.name}! We’ll get back to you with availability and a tailored quote, usually within one business
          day. A confirmation is on its way to {form.email}.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus('idle');
            setForm({ ...EMPTY, service: presetService });
            setErrors({});
            setTouched(false);
          }}
          className="mt-6 text-sm font-semibold text-[#00b5be] hover:underline"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className={`${shell} grid sm:grid-cols-2 gap-5`}>
      <Corners />
      <div className="sm:col-span-2 flex items-center justify-between">
        <h2 className="font-heading font-extrabold text-xl text-white">Session enquiry</h2>
        <span className="ph-mono text-[10px] tracking-[0.2em] text-[#00b5be] flex items-center gap-2">
          <span className="ph-blink w-2 h-2 rounded-full bg-[#00b5be]" /> READY
        </span>
      </div>

      <label>
        <span className={label}>Name *</span>
        <input name="name" value={form.name} onChange={onChange} placeholder="Jane Smith" className={field(errors.name)} autoComplete="name" />
        <Err msg={errors.name} />
      </label>
      <label>
        <span className={label}>Phone *</span>
        <input name="phone" type="tel" value={form.phone} onChange={onChange} placeholder="04XX XXX XXX" className={field(errors.phone)} autoComplete="tel" />
        <Err msg={errors.phone} />
      </label>
      <label className="sm:col-span-2">
        <span className={label}>Email *</span>
        <input name="email" type="email" value={form.email} onChange={onChange} placeholder="jane@email.com" className={field(errors.email)} autoComplete="email" />
        <Err msg={errors.email} />
      </label>

      <fieldset className="sm:col-span-2">
        <legend className={label}>What do you need? *</legend>
        <div className="grid grid-cols-3 gap-2">
          {SERVICES.map(({ v, Icon }) => (
            <label key={v} className="cursor-pointer">
              <input type="radio" name="service" value={v} checked={form.service === v} onChange={onChange} className="peer sr-only" />
              <span
                className={`flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2 rounded-xl border bg-white/[0.04] px-2 py-3 text-xs sm:text-sm font-semibold text-white/70 transition peer-checked:border-[#00b5be] peer-checked:bg-[#00b5be]/[0.18] peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-[#00b5be]/50 ${
                  errors.service ? 'border-red-400/80' : 'border-white/[0.15]'
                }`}
              >
                <Icon className="w-4 h-4" /> {v}
              </span>
            </label>
          ))}
        </div>
        <Err msg={errors.service} />
      </fieldset>

      <label>
        <span className={label}>Session type *</span>
        <select name="type" value={form.type} onChange={onChange} className={field(errors.type)}>
          <option value="" disabled className="bg-[#0d1f3c]">Select…</option>
          {PHOTO_SERVICES.map((s) => (
            <option key={s.title} value={s.title} className="bg-[#0d1f3c]">{s.title}</option>
          ))}
          <option value="Something else" className="bg-[#0d1f3c]">Something else</option>
        </select>
        <Err msg={errors.type} />
      </label>
      <label>
        <span className={label}>Suburb / location *</span>
        <input name="suburb" value={form.suburb} onChange={onChange} placeholder="e.g. Fitzroy Gardens" className={field(errors.suburb)} />
        <Err msg={errors.suburb} />
      </label>

      <label className="sm:col-span-2">
        <span className={label}>Preferred date</span>
        <input name="date" type="date" value={form.date} onChange={onChange} className={field()} />
      </label>

      <label className="sm:col-span-2">
        <span className={label}>About your shoot *</span>
        <textarea
          name="message"
          rows={5}
          value={form.message}
          onChange={onChange}
          placeholder="Number of people, the look you’re after, how you’ll use the photos/video…"
          className={`${field(errors.message)} resize-none`}
        />
        <Err msg={errors.message} />
      </label>

      <div className="sm:col-span-2">
        {status === 'error' && (
          <div className="mb-4 rounded-xl border border-red-400/40 bg-red-500/10 px-4 py-3 text-center text-sm text-red-200">
            Something went wrong sending your enquiry. Please call us on{' '}
            <a href={PHOTO_CONTACT.phoneHref} className="font-semibold underline">{PHOTO_CONTACT.phone}</a>.
          </div>
        )}
        <button
          type="submit"
          disabled={status === 'sending'}
          className="btn-primary btn-glow w-full justify-center rounded-2xl disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {status === 'sending' ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" /> Sending…
            </>
          ) : (
            <>
              Send enquiry <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
        <p className="mt-3 text-center text-xs text-white/40">No obligation. We’ll reply with availability and a clear quote.</p>
      </div>
    </form>
  );
}
