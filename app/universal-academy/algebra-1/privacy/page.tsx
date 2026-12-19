import { site } from "@/lib/site";

export const metadata = {
  title: "Privacy — Universal Academy Algebra 1",
  description: "Privacy policy for Universal Academy Algebra 1.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <section className="section process-intro">
      <div className="container manifesto-grid">
        <p className="eyebrow">Universal Academy · Legal</p>
        <div>
          <h2>Universal Academy Algebra 1 Privacy Policy</h2>
          <p className="large-copy">
            Universal Academy Algebra 1 is a complete Algebra 1 course that
            runs on your device.
          </p>
          <p className="large-copy">
            This policy describes how {site.legalName} (“we”) handles
            information in connection with Universal Academy Algebra 1 (the
            “App”). Last updated: December 19, 2026.
          </p>
          <p className="large-copy">
            <strong>Information we process.</strong> The App stores lesson
            progress, answers, settings, and scratch-paper work on your
            device so you can continue later. That information stays on the
            device. The App does not require an account.
          </p>
          <p className="large-copy">
            <strong>On-device processing.</strong> Lessons, practice,
            grading, and solutions run on your device. The App does not send
            your practice data to Altaris Labs.
          </p>
          <p className="large-copy">
            <strong>What we do not do.</strong> We do not sell your personal
            information. The App does not show ads, does not track you, and
            does not require you to type an email address.
          </p>
          <p className="large-copy">
            <strong>Beta / TestFlight builds.</strong> If you install a beta
            through Apple TestFlight, Apple may process installation and
            crash diagnostic information under Apple’s terms. We use
            TestFlight only to distribute pre-release builds.
          </p>
          <p className="large-copy">
            <strong>Children.</strong> The App is a study tool for Algebra 1.
            We do not knowingly collect personal information from children.
          </p>
          <p className="large-copy">
            <strong>Changes.</strong> We may update this policy as the App
            evolves. The “Last updated” date above will change when we do.
          </p>
          <p className="large-copy">
            <strong>Contact.</strong> Questions: {site.email}
          </p>
        </div>
      </div>
    </section>
  );
}
