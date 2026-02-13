"use client";

import { useState } from "react";

type FeedbackWidgetProps = {
  prompt: string;
  successMessage: string;
};

export default function FeedbackWidget({ prompt, successMessage }: FeedbackWidgetProps) {
  const [value, setValue] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2 rounded-md border border-slate-200 p-4 dark:border-slate-800">
      <p className="text-sm font-semibold">{prompt}</p>
      <textarea
        data-testid="feedback-input"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-900"
        rows={3}
      />
      <button
        type="submit"
        data-testid="feedback-submit"
        className="rounded-md bg-slate-900 px-3 py-1 text-sm text-white dark:bg-slate-100 dark:text-slate-900"
      >
        Submit
      </button>
      {submitted ? (
        <div data-testid="feedback-success-message" className="text-xs text-emerald-600">
          {successMessage}
        </div>
      ) : null}
    </form>
  );
}
