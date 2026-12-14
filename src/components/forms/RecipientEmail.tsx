"use client";

import { useEffect, useState } from "react";
import { EmailLink } from "@/components/ui/EmailLink";
import { CATEGORY_EVENT } from "./InquiryForm";

/**
 * Inbox shown beside a form. On the contact form it switches to the exports
 * inbox while the "Food Trading & Export" category is selected.
 */
export function RecipientEmail({
  label,
  email,
  exportsLabel,
  exportsEmail,
  followCategory = false,
}: {
  label: string;
  email: string;
  exportsLabel: string;
  exportsEmail: string;
  followCategory?: boolean;
}) {
  const [food, setFood] = useState(false);

  useEffect(() => {
    if (!followCategory) return;
    const onChange = (e: Event) => setFood((e as CustomEvent<string>).detail === "food");
    window.addEventListener(CATEGORY_EVENT, onChange);
    return () => window.removeEventListener(CATEGORY_EVENT, onChange);
  }, [followCategory]);

  const showExports = followCategory && food && exportsEmail !== email;
  return (
    <div aria-live="polite">
      <p className="text-ink-muted">{showExports ? exportsLabel : label}</p>
      <EmailLink email={showExports ? exportsEmail : email} className="mt-1 inline-block font-semibold text-navy-900 hover:underline" />
    </div>
  );
}
