import Link from "next/link";

import { site } from "@/lib/site";

export const metadata = {
  title: "Support — Universal Academy Algebra 1",
  description:
    "Get help with Universal Academy Algebra 1: practice, progress, solutions, and offline study.",
};

export default function Page() {
  return (
    <section className="section process-intro">
      <div className="container manifesto-grid">
        <p className="eyebrow">Universal Academy · Support</p>
        <div>
          <h2>Universal Academy Algebra 1 support</h2>
          <p className="large-copy">
            Help with lessons, practice, worked solutions, scratch paper, and
            saved progress in Universal Academy Algebra 1.
          </p>
          <p className="large-copy">
            Email{" "}
            <a className="text-link" href={`mailto:${site.email}`}>
              {site.email}
            </a>{" "}
            to report a bug, ask a question, or suggest an improvement.
            Include the device you are using and a short description of what
            happened.
          </p>
          <p className="large-copy">
            <strong>Progress.</strong> Lesson progress and scratch-paper work
            stay on the device. Reopening the app continues from the saved
            place. There is no account to create or restore.
          </p>
          <p className="large-copy">
            <strong>Offline study.</strong> The course works with no internet
            connection. If a page in the app does not load, close the app and
            open it again.
          </p>
          <p className="large-copy">
            <strong>Answers and solutions.</strong> If the value is right but
            the form is wrong, the app asks you to enter the required form.
            After you submit, Show solution opens the step-by-step method for
            that problem.
          </p>
          <div className="hero-actions">
            <a className="button primary" href={`mailto:${site.email}`}>
              Email support
            </a>
            <Link
              className="button secondary"
              href="/universal-academy/algebra-1"
            >
              App overview
            </Link>
            <Link
              className="button secondary"
              href="/universal-academy/algebra-1/privacy"
            >
              Privacy policy
            </Link>
          </div>
          <p className="large-copy">
            <Link className="text-link" href="/support">
              Altaris Labs support
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
