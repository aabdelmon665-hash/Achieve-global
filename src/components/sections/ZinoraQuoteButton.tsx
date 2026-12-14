"use client";

import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { ZINORA_EVENT } from "@/components/forms/InquiryForm";

/** Scrolls to the export form and fills in ZINORA as the product and brand. */
export function ZinoraQuoteButton({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <a
      href="#inquiry"
      onClick={() => window.dispatchEvent(new Event(ZINORA_EVENT))}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-sm bg-navy-900 px-6 py-3.5 text-sm font-semibold tracking-wide text-white transition-colors duration-200 hover:bg-navy-800 focus-visible:outline-offset-4 ${className}`}
    >
      {children}
      <Icon name="arrow" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
    </a>
  );
}
