import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Privacy policy describing how we collect, use, and protect your information.",
};

export default function PrivacyPage() {
  return (
    <div className="pt-28">
      <section className="bg-bg py-20" aria-label="Privacy">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-text">Privacy Policy</h1>
          <p className="mt-4 text-gray-700 dark:text-gray-300">
            This Privacy Policy explains how we collect, use, and protect your
            information when you use this website.
          </p>

          <div className="mt-10 space-y-10 text-gray-700 dark:text-gray-300">
            <section aria-label="Information we collect" className="space-y-3">
              <h2 className="text-xl font-bold text-text">Information we collect</h2>
              <p>
                We may collect information you provide directly, such as when you
                submit the contact form.
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong className="text-text">Contact details</strong>: name,
                  email address, and the message you send.
                </li>
                <li>
                  <strong className="text-text">Usage data</strong>: basic
                  device/browser information and pages viewed (if analytics are
                  enabled).
                </li>
              </ul>
            </section>

            <section aria-label="How we use your information" className="space-y-3">
              <h2 className="text-xl font-bold text-text">How we use your information</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>To respond to your inquiries and provide requested information.</li>
                <li>To improve site performance, usability, and content.</li>
                <li>To prevent spam, abuse, or security incidents.</li>
              </ul>
            </section>

            <section aria-label="Cookies and analytics" className="space-y-3">
              <h2 className="text-xl font-bold text-text">Cookies and analytics</h2>
              <p>
                This website may use cookies or similar technologies for
                functionality and analytics. If enabled, analytics tools may
                collect aggregated usage information (for example, page views and
                general device information).
              </p>
            </section>

            <section aria-label="Sharing of information" className="space-y-3">
              <h2 className="text-xl font-bold text-text">Sharing of information</h2>
              <p>
                We do not sell your personal information. We may share data with
                service providers only as needed to operate the site (for example,
                hosting, email delivery, or analytics), subject to their privacy
                terms.
              </p>
            </section>

            <section aria-label="Data retention" className="space-y-3">
              <h2 className="text-xl font-bold text-text">Data retention</h2>
              <p>
                We retain contact messages only as long as necessary to respond and
                maintain business records. We may retain aggregated analytics data
                for longer periods.
              </p>
            </section>

            <section aria-label="Security" className="space-y-3">
              <h2 className="text-xl font-bold text-text">Security</h2>
              <p>
                We take reasonable steps to protect your information. However, no
                method of transmission or storage is 100% secure.
              </p>
            </section>

            <section aria-label="Your choices" className="space-y-3">
              <h2 className="text-xl font-bold text-text">Your choices</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  You can contact us to request access, correction, or deletion of
                  your personal information.
                </li>
                <li>
                  You can disable cookies in your browser settings (some site
                  functionality may be affected).
                </li>
              </ul>
            </section>

            <section aria-label="Contact" className="space-y-3">
              <h2 className="text-xl font-bold text-text">Contact</h2>
              <p>
                If you have questions about this Privacy Policy, please contact us
                using the details on the Contact page.
              </p>
            </section>

            <section aria-label="Updates" className="space-y-3">
              <h2 className="text-xl font-bold text-text">Updates to this policy</h2>
              <p>
                We may update this Privacy Policy from time to time. Changes will
                be posted on this page.
              </p>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}
