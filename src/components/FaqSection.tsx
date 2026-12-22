import { useState } from 'react';
import {
  ChevronDown,
  ChevronsDownUp,
  ChevronsUpDown,
  MessageCircle,
} from 'lucide-react';
import { CLINIC_INFO, FAQ_ITEM_IDS } from '../data/clinic';
import { useLanguage } from '../i18n/LanguageContext';
import type { FaqItemId } from '../i18n/types';

export function FaqSection() {
  const { t } = useLanguage();
  const [openIds, setOpenIds] = useState<FaqItemId[]>(['first-visit']);

  const allExpanded = openIds.length === FAQ_ITEM_IDS.length;

  const toggleItem = (id: FaqItemId) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleToggleAll = () => {
    setOpenIds(allExpanded ? [] : [...FAQ_ITEM_IDS]);
  };

  return (
    <section
      id="sss"
      aria-labelledby="faq-heading"
      className="bg-[#F2F6FB] border-t border-[#D3DFEC] py-16 sm:py-20 lg:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5">
          <div className="max-w-2xl text-start">
            <p className="text-[13px] font-semibold text-[#104E8B]">
              {t.faq.eyebrow}
            </p>
            <h2
              id="faq-heading"
              className="mt-2 text-[28px] sm:text-[36px] font-semibold text-[#0D1F35]"
            >
              {t.faq.heading}
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.68] text-[#3B516B]">
              {t.faq.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={handleToggleAll}
            className="inline-flex min-h-[40px] items-center gap-2 self-start sm:self-end rounded-lg border border-[#C6D6E8] bg-white px-3.5 py-2 text-[13px] font-semibold text-[#104E8B] hover:border-[#104E8B] hover:bg-[#EBF2F9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {allExpanded ? (
              <>
                <ChevronsDownUp className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.faq.collapseAll}</span>
              </>
            ) : (
              <>
                <ChevronsUpDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.faq.expandAll}</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-9 space-y-3">
          {FAQ_ITEM_IDS.map((id, index) => {
            const item = t.faq.items[id];
            const isOpen = openIds.includes(id);
            const triggerId = `faq-trigger-${id}`;
            const panelId = `faq-panel-${id}`;

            return (
              <div
                key={id}
                className={`overflow-hidden rounded-2xl border bg-white transition-colors duration-200 ${
                  isOpen
                    ? 'border-[#104E8B]/45 shadow-sm'
                    : 'border-[#C6D6E8] hover:border-[#89B3DD]'
                }`}
              >
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-start cursor-pointer"
                  >
                    <span className="flex items-start gap-3.5 min-w-0">
                      <span
                        dir="ltr"
                        className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[12px] font-semibold tabular-nums transition-colors ${
                          isOpen
                            ? 'bg-[#104E8B] text-white'
                            : 'bg-[#EBF2F9] text-[#104E8B]'
                        }`}
                        aria-hidden="true"
                      >
                        {index + 1}
                      </span>
                      <span className="text-[16px] sm:text-[17px] font-semibold leading-[1.45] text-[#0D1F35]">
                        {item.question}
                      </span>
                    </span>

                    <span
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                        isOpen
                          ? 'bg-[#EBF2F9] text-[#104E8B]'
                          : 'text-[#59708A]'
                      }`}
                      aria-hidden="true"
                    >
                      <ChevronDown
                        className={`h-5 w-5 transition-transform duration-300 ease-out ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </span>
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-[#EBF2F9] px-5 pb-5 pt-3.5 sm:px-6 sm:pb-6 ps-14 sm:ps-16 text-start">
                      <p className="text-[15px] leading-[1.72] text-[#3B516B]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom WhatsApp CTA */}
        <div className="mt-10 rounded-2xl border border-[#C6D6E8] bg-white p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-start shadow-xs">
          <div>
            <h3 className="text-[18px] sm:text-[20px] font-semibold text-[#0D1F35]">
              {t.faq.ctaHeading}
            </h3>
          </div>
          <a
            href={CLINIC_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#104E8B] px-5 py-2.5 text-[14.5px] font-semibold text-white hover:bg-[#0B3B6B] transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.faq.ctaButton}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
