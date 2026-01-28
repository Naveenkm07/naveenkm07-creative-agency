import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms of service outlining acceptable use and limitations.",
};

export default function TermsPage() {
  return (
    <div className="pt-28">
      <section className="bg-bg py-20" aria-label="Terms">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-text">Terms of Service</h1>
          <p className="mt-4 text-gray-700 dark:text-gray-300">
            These Terms of Service govern your use of this website. By accessing
            or using the site, you agree to these terms.
          </p>

          <div className="mt-10 space-y-10 text-gray-700 dark:text-gray-300">
            <section aria-label="Use of the website" className="space-y-3">
              <h2 className="text-xl font-bold text-text">Use of the website</h2>
              <p>
                You agree to use the website for lawful purposes only and not to
                misuse, disrupt, or attempt to gain unauthorized access to the
                site.
              </p>
            </section>

            <section aria-label="Intellectual property" className="space-y-3">
              <h2 className="text-xl font-bold text-text">Intellectual property</h2>
              <p>
                The website and its content (including design, text, graphics, and
                code) are protected by intellectual property laws. You may not
                copy, reproduce, or redistribute site content without permission,
                except where allowed by law.
              </p>
            </section>

            <section aria-label="Third-party links" className="space-y-3">
              <h2 className="text-xl font-bold text-text">Third-party links</h2>
              <p>
                The website may link to third-party sites. We are not responsible
                for the content, policies, or practices of those sites.
              </p>
            </section>

            <section aria-label="Disclaimer" className="space-y-3">
              <h2 className="text-xl font-bold text-text">Disclaimer</h2>
              <p>
                The website is provided on an “as is” and “as available” basis. We
                do not make warranties of any kind, express or implied, regarding
                the website&apos;s operation or the information provided.
              </p>
            </section>

            <section aria-label="Limitation of liability" className="space-y-3">
              <h2 className="text-xl font-bold text-text">Limitation of liability</h2>
              <p>
                To the fullest extent permitted by law, we will not be liable for
                any indirect, incidental, special, consequential, or punitive
                damages arising out of your use of the website.
              </p>
            </section>

            <section aria-label="Changes to the site" className="space-y-3">
              <h2 className="text-xl font-bold text-text">Changes to the site</h2>
              <p>
                We may update or discontinue any part of the website at any time
                without notice.
              </p>
            </section>

            <section aria-label="Changes to these terms" className="space-y-3">
              <h2 className="text-xl font-bold text-text">Changes to these terms</h2>
              <p>
                We may update these Terms of Service from time to time. Changes
                will be posted on this page.
              </p>
            </section>

            <section aria-label="Governing law" className="space-y-3">
              <h2 className="text-xl font-bold text-text">Governing law</h2>
              <p>
                These terms are governed by applicable laws in your jurisdiction,
                without regard to conflict of law principles.
              </p>
            </section>

            <section aria-label="Contact" className="space-y-3">
              <h2 className="text-xl font-bold text-text">Contact</h2>
              <p>
                If you have questions about these Terms of Service, please contact
                us using the details on the Contact page.
              </p>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}
