import Link from "next/link";

export const metadata = {
  title: "Universal Academy Algebra 1",
  description:
    "A complete Algebra 1 course in one app. Learn, practice, and reach the proficiency to pass any Algebra 1 class or test.",
};

export default function Page() {
  return (
    <section className="section process-intro">
      <div className="container manifesto-grid">
        <p className="eyebrow">Universal Academy</p>
        <div>
          <h2>Algebra 1, complete in one app.</h2>
          <p className="large-copy">
            Universal Academy Algebra 1 is a complete Algebra 1 course. Use it
            as your only resource. Follow the lessons, practice until every
            skill is solid, and finish with the proficiency to pass any
            Algebra 1 class or test.
          </p>
          <p className="large-copy">
            Everything you need is in the app. Lessons, worked examples,
            practice, and progress tracking run on your device. You can study
            with no textbook, no videos, and no internet connection.
          </p>
          <p className="large-copy">
            The course starts with the number skills Algebra 1 depends on,
            then continues through expressions, equations, inequalities,
            linear functions, graphing, systems, exponents, polynomials,
            factoring, quadratics, radicals, rational expressions, and
            applied problems.
          </p>
          <p className="large-copy">
            After each answer, the app can show a full step-by-step solution.
            Color marks the part of the math that changes. Notes explain the
            rule when you want the reason behind a step.
          </p>
          <div className="hero-actions">
            <Link
              className="button primary"
              href="/universal-academy/algebra-1/support"
            >
              Support
            </Link>
            <Link
              className="button secondary"
              href="/universal-academy/algebra-1/privacy"
            >
              Privacy policy
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
