import { useState, type FormEvent } from "react";
import { projectTypes, siteConfig } from "../data/portfolio";

export default function Contact() {
  const [fallbackUrl, setFallbackUrl] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const message = [
      "مرحبًا محمود، أرغب في الاستفسار عن مشروع تصوير.",
      `الاسم: ${String(data.get("name") ?? "").trim()}`,
      `نوع المشروع: ${String(data.get("projectType") ?? "").trim()}`,
      `رقم التواصل: ${String(data.get("phone") ?? "").trim()}`,
      `تفاصيل المشروع: ${String(data.get("details") ?? "").trim()}`,
    ].join("\n");
    const url = `${siteConfig.whatsappHref}?text=${encodeURIComponent(message)}`;
    setFallbackUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="contact section-wrap page-gutter reveal" id="contact" aria-labelledby="contact-title">
      <div className="contact__intro">
        <p className="eyebrow">لنبدأ من فكرتك</p>
        <h2 id="contact-title">{siteConfig.contactTitle}</h2>
        <p>{siteConfig.contactDescription}</p>
        <div className="contact-links">
          <a className="contact-link contact-link--primary" href={siteConfig.whatsappHref} target="_blank" rel="noreferrer">
            <span>واتساب</span><span aria-hidden="true">↗</span>
          </a>
          <a className="contact-link" href={siteConfig.phoneHref}>
            <span dir="ltr">{siteConfig.phoneDisplay}</span><span aria-hidden="true">↗</span>
          </a>
          <a className="contact-link" href={siteConfig.instagramUrl} target="_blank" rel="noreferrer">
            <span dir="ltr">{siteConfig.instagramHandle}</span><span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="contact-form__row">
          <label>
            <span>الاسم</span>
            <input autoComplete="name" name="name" placeholder="اسمك" required />
          </label>
          <label>
            <span>نوع المشروع</span>
            <select defaultValue="" name="projectType" required>
              <option disabled value="">اختر نوع المشروع</option>
              {projectTypes.map((type) => <option key={type} value={type}>{type}</option>)}
            </select>
          </label>
        </div>
        <label>
          <span>رقم التواصل</span>
          <input autoComplete="tel" inputMode="tel" name="phone" placeholder="رقم الهاتف" required />
        </label>
        <label>
          <span>تفاصيل سريعة</span>
          <textarea name="details" placeholder="ما الذي ترغب في تصويره؟" required rows={3} />
        </label>
        <div className="contact-form__submit">
          <button className="button button--olive submit-button" type="submit">
            جهّز رسالة واتساب <span aria-hidden="true">↗</span>
          </button>
          <p className="form-status" role="status" aria-live="polite">
            {fallbackUrl
              ? "إذا لم يفتح واتساب تلقائيًا، استخدم الرابط لإرسال رسالتك:"
              : "لن تُرسل البيانات إلا عند اختيارك زر واتساب."}
          </p>
          {fallbackUrl && (
            <a className="text-link contact-form__fallback" href={fallbackUrl} rel="noreferrer" target="_blank">
              فتح رسالة واتساب <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </form>
    </section>
  );
}
