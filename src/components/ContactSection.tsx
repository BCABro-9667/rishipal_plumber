import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  Phone,
} from 'lucide-react';
import { siteConfig, type PlumbingServiceItem } from '../config/siteConfig';
import {
  buildMailtoEnquiryUrl,
  buildWhatsAppUrl,
  formatWhatsAppMessage,
  hasValidationErrors,
  validateEnquiryForm,
  type ActiveSocialLink,
  type EnquiryFormErrors,
} from '../utils/plumbingSite';
import {
  createLeadSignature,
  LeadConversionTracker,
  trackCallClick,
  trackWhatsAppClick,
} from '../utils/analytics';
import { SocialIcons, WhatsAppIcon } from './SocialIcons';

interface ContactSectionProps {
  services: PlumbingServiceItem[];
  selectedServiceId: string;
  onChangeServiceId: (serviceId: string) => void;
  socialLinks: ActiveSocialLink[];
  selectionNonce: number;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  services,
  selectedServiceId,
  onChangeServiceId,
  socialLinks,
  selectionNonce,
}) => {
  const [name, setName] = useState('');
  const [locality, setLocality] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<EnquiryFormErrors>({});
  const [preparedDraft, setPreparedDraft] = useState<{
    href: string;
    message: string;
    isWhatsApp: boolean;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const leadTrackerRef = useRef<LeadConversionTracker | null>(null);
  if (!leadTrackerRef.current) {
    leadTrackerRef.current = new LeadConversionTracker();
  }

  useEffect(() => {
    if (selectionNonce > 0 && nameInputRef.current) {
      nameInputRef.current.focus({ preventScroll: true });
    }
  }, [selectionNonce]);

  const activeService =
    services.find((item) => item.id === selectedServiceId) ?? services[0];

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateEnquiryForm({
      name,
      locality,
      serviceId: selectedServiceId,
      description,
    });

    if (hasValidationErrors(validationErrors)) {
      setErrors(validationErrors);
      setPreparedDraft(null);
      return;
    }

    setErrors({});
    const payload = {
      serviceTitle: activeService ? activeService.title : selectedServiceId,
      locality,
      description,
      name,
    };

    const formattedMessage = formatWhatsAppMessage(
      siteConfig.whatsapp.messageTemplate,
      payload
    );

    const whatsappHref = buildWhatsAppUrl(siteConfig, payload);
    const targetHref = whatsappHref ?? buildMailtoEnquiryUrl(siteConfig, payload);

    setPreparedDraft({
      href: targetHref,
      message: formattedMessage,
      isWhatsApp: Boolean(whatsappHref),
    });
    setCopied(false);

    // Track generate_lead once per confirmed valid enquiry submission without PII
    const leadSignature = createLeadSignature({
      serviceId: selectedServiceId,
      name,
      locality,
      description,
    });
    leadTrackerRef.current?.trackOnce(leadSignature, {
      method: whatsappHref ? 'whatsapp' : 'email',
      serviceId: activeService ? activeService.id : selectedServiceId,
    });

    // Open target cleanly using an anchor element without calling window.open
    const anchor = document.createElement('a');
    anchor.href = targetHref;
    if (whatsappHref) {
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
    }
    anchor.click();
  };

  const handleCopyMessage = async () => {
    if (!preparedDraft) return;
    try {
      await navigator.clipboard.writeText(preparedDraft.message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 py-14 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Direct contact details */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F1F3D]">
              Contact Rishipal Kashyap
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-[#334766]">
              Call directly to talk about the plumbing issue, or send your locality and problem details on WhatsApp.
            </p>

            <div className="mt-6 space-y-3">
              <a
                href={siteConfig.business.phoneHref}
                onClick={() => trackCallClick('contact_card')}
                className="flex items-center gap-3 p-4 rounded-xl border border-[#E3DFD7] bg-white hover:border-[#1D54A6] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D54A6]"
              >
                <span className="w-10 h-10 rounded-full bg-[#F2F5FA] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-[#1D54A6]" aria-hidden="true" />
                </span>
                <span>
                  <span className="block text-xs font-medium text-[#4A5D7A]">
                    Call mobile
                  </span>
                  <span className="block text-base font-semibold text-[#0F1F3D] tabular-nums">
                    {siteConfig.business.mobileDisplay}
                  </span>
                </span>
              </a>

              {siteConfig.whatsapp.enabled && (
                <a
                  href={siteConfig.whatsapp.directLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick('contact_card')}
                  className="flex items-center gap-3 p-4 rounded-xl border border-[#E3DFD7] bg-white hover:border-[#1D54A6] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D54A6]"
                >
                  <span className="w-10 h-10 rounded-full bg-[#F2F5FA] flex items-center justify-center shrink-0">
                    <WhatsAppIcon className="w-5 h-5 text-[#1D54A6]" />
                  </span>
                  <span>
                    <span className="block text-xs font-medium text-[#4A5D7A]">
                      WhatsApp chat
                    </span>
                    <span className="block text-base font-semibold text-[#0F1F3D]">
                      Message on WhatsApp
                    </span>
                  </span>
                </a>
              )}

              <a
                href={siteConfig.business.emailHref}
                className="flex items-center gap-3 p-4 rounded-xl border border-[#E3DFD7] bg-white hover:border-[#1D54A6] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D54A6]"
              >
                <span className="w-10 h-10 rounded-full bg-[#F2F5FA] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-[#1D54A6]" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-medium text-[#4A5D7A]">
                    Email
                  </span>
                  <span className="block text-base font-semibold text-[#0F1F3D] break-all">
                    {siteConfig.business.email}
                  </span>
                </span>
              </a>
            </div>

            {socialLinks.length > 0 && (
              <div className="mt-6 pt-6 border-t border-[#E6E2D8]">
                <p className="text-sm font-medium text-[#334766] mb-3">
                  Connect online
                </p>
                <SocialIcons links={socialLinks} variant="light" />
              </div>
            )}
          </div>

          {/* Enquiry form */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl border border-[#E3DFD7] bg-white">
              <h3 className="font-display text-xl font-bold text-[#0F1F3D]">
                {siteConfig.whatsapp.enabled
                  ? 'Send your plumbing problem on WhatsApp'
                  : 'Send your plumbing enquiry'}
              </h3>
              <p className="mt-1.5 text-sm text-[#334766]">
                Fill in your area in Bareilly and what needs fixing.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-sm font-medium text-[#0F1F3D] mb-1.5"
                    >
                      Your name
                    </label>
                    <input
                      ref={nameInputRef}
                      id="enquiry-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-enquiry-name' : undefined}
                      placeholder="Name"
                      className={`w-full min-h-[44px] px-0 py-2.5 rounded-none border-0 border-b bg-transparent text-base text-[#0F1F3D] placeholder:text-[#6B7A90] transition-colors focus:outline-none focus:border-b-2 focus:border-[#1D54A6] ${
                        errors.name ? 'border-[#B42318]' : 'border-[#CFCAC0]'
                      }`}
                    />
                    {errors.name && (
                      <p id="error-enquiry-name" className="mt-1.5 text-xs font-medium text-[#B42318]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-locality"
                      className="block text-sm font-medium text-[#0F1F3D] mb-1.5"
                    >
                      Locality in Bareilly
                    </label>
                    <input
                      id="enquiry-locality"
                      name="locality"
                      type="text"
                      required
                      value={locality}
                      onChange={(e) => {
                        setLocality(e.target.value);
                        if (errors.locality) {
                          setErrors((prev) => ({ ...prev, locality: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.locality)}
                      aria-describedby={errors.locality ? 'error-enquiry-locality' : undefined}
                      placeholder="Location"
                      className={`w-full min-h-[44px] px-0 py-2.5 rounded-none border-0 border-b bg-transparent text-base text-[#0F1F3D] placeholder:text-[#6B7A90] transition-colors focus:outline-none focus:border-b-2 focus:border-[#1D54A6] ${
                        errors.locality ? 'border-[#B42318]' : 'border-[#CFCAC0]'
                      }`}
                    />
                    {errors.locality && (
                      <p id="error-enquiry-locality" className="mt-1.5 text-xs font-medium text-[#B42318]">
                        {errors.locality}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-service"
                    className="block text-sm font-medium text-[#0F1F3D] mb-1.5"
                  >
                    Service needed
                  </label>
                  <select
                    id="enquiry-service"
                    name="service"
                    required
                    value={selectedServiceId}
                    onChange={(e) => {
                      onChangeServiceId(e.target.value);
                      if (errors.serviceId) {
                        setErrors((prev) => ({ ...prev, serviceId: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.serviceId)}
                    aria-describedby={errors.serviceId ? 'error-enquiry-service' : undefined}
                    className={`w-full min-h-[44px] px-0 py-2.5 rounded-none border-0 border-b bg-transparent text-base text-[#0F1F3D] transition-colors focus:outline-none focus:border-b-2 focus:border-[#1D54A6] ${
                      errors.serviceId ? 'border-[#B42318]' : 'border-[#CFCAC0]'
                    }`}
                  >
                    {services.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                  {errors.serviceId && (
                    <p id="error-enquiry-service" className="mt-1.5 text-xs font-medium text-[#B42318]">
                      {errors.serviceId}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-description"
                    className="block text-sm font-medium text-[#0F1F3D] mb-1.5"
                  >
                    Brief description
                  </label>
                  <textarea
                    id="enquiry-description"
                    name="description"
                    rows={3}
                    required
                    value={description}
                    onChange={(e) => {
                      setDescription(e.target.value);
                      if (errors.description) {
                        setErrors((prev) => ({ ...prev, description: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby={
                      errors.description ? 'error-enquiry-description' : undefined
                    }
                    placeholder="Describe Your Problem"
                    className={`w-full px-0 py-2.5 rounded-none border-0 border-b bg-transparent text-base text-[#0F1F3D] placeholder:text-[#6B7A90] transition-colors focus:outline-none focus:border-b-2 focus:border-[#1D54A6] ${
                      errors.description ? 'border-[#B42318]' : 'border-[#CFCAC0]'
                    }`}
                  />
                  {errors.description && (
                    <p
                      id="error-enquiry-description"
                      className="mt-1.5 text-xs font-medium text-[#B42318]"
                    >
                      {errors.description}
                    </p>
                  )}
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-[50px] bg-[#1D54A6] text-white text-base font-semibold hover:bg-[#174488] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D54A6] cursor-pointer"
                  >
                    {siteConfig.whatsapp.enabled ? (
                      <>
                        <WhatsAppIcon className="w-4 h-4 shrink-0" />
                        <span>Continue on WhatsApp</span>
                      </>
                    ) : (
                      <>
                        <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Send Enquiry by Email</span>
                      </>
                    )}
                  </button>
                </div>
              </form>

              {preparedDraft && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 p-4 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC]"
                >
                  <p className="text-sm font-semibold text-[#0F1F3D]">
                    {preparedDraft.isWhatsApp
                      ? 'WhatsApp enquiry draft prepared'
                      : 'Email enquiry draft prepared'}
                  </p>
                  <p className="mt-1 text-sm text-[#334766]">
                    {preparedDraft.isWhatsApp
                      ? 'Attach a photo in WhatsApp if helpful before pressing Send. Sending this message starts a chat to check availability and does not confirm a visit time automatically.'
                      : 'Use your email app to send the message below, or call Rishipal directly on +91 81717 63253.'}
                  </p>

                  <p className="mt-3 p-3 rounded-lg bg-white border border-[#E2E8F0] text-xs sm:text-sm text-[#0F1F3D] break-words">
                    {preparedDraft.message}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-2.5">
                    <a
                      href={preparedDraft.href}
                      target={preparedDraft.isWhatsApp ? '_blank' : undefined}
                      rel={preparedDraft.isWhatsApp ? 'noopener noreferrer' : undefined}
                      onClick={() => {
                        if (preparedDraft.isWhatsApp) {
                          trackWhatsAppClick('contact_draft_followup');
                        }
                      }}
                      className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2 rounded-[50px] bg-[#1D54A6] text-white text-sm font-semibold hover:bg-[#174488] transition-colors"
                    >
                      <span>
                        {preparedDraft.isWhatsApp ? 'Open WhatsApp' : 'Open Email App'}
                      </span>
                      <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 py-2 rounded-[50px] border border-[#CFCAC0] bg-white text-sm font-semibold text-[#0F1F3D] hover:border-[#1D54A6] transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-[#1D54A6]" aria-hidden="true" />
                          <span>Message copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" aria-hidden="true" />
                          <span>Copy message</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
