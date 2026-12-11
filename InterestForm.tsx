"use client";

import { useState } from "react";
import { btn } from "./ui";

/**
 * Demo form. It never reads, stores or transmits the email value, and it never
 * shows a success state, because nothing is submitted.
 */
export function InterestForm() {
  const [notice, setNotice] = useState(false);

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        e.currentTarget.reset();
        setNotice(true);
      }}
      className="max-w-xl"
    >
      <p className="label text-stone">Demo only</p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <div className="flex-1">
          <label htmlFor="interest-email" className="label block text-stone">
            Email (optional)
          </label>
          <input
            id="interest-email"
            name="email"
            type="email"
            autoComplete="off"
            placeholder="Not collected in this prototype"
            className="mt-2 min-h-12 w-full border border-ivory/50 bg-transparent px-4 text-ivory placeholder:text-stone/80"
          />
        </div>
        <button type="submit" className={`${btn.onDark} self-end`}>
          Preview form
        </button>
      </div>
      <p className="mt-4 text-sm text-stone">
        This is a demonstration of a future launch-interest form. In prototype mode no email address is collected,
        stored or sent. When the real form launches, it will ask for clear consent before anything is saved.
      </p>
      <p role="status" className="mt-3 min-h-6 text-sm text-ivory">
        {notice ? "Nothing was submitted. This prototype does not collect personal information." : ""}
      </p>
    </form>
  );
}
