import React from 'react';
import Link from 'next/link';

const H2 = ({ children }) => (
  <h2 className="text-2xl font-bold text-primary mt-8 mb-4">{children}</h2>
);

const Terms = () => {
  return (
    <div className="terms-page pt-24 pb-16">
      <section className="bg-white py-16 mb-8 border-b border-gray-100">
        <div className="container text-center">
          <h1 className="heading-1 mb-4">Terms of <span className="text-accent">Service</span></h1>
          <p className="text-lead max-w-2xl mx-auto">Last updated: December 21, 2026</p>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container max-w-4xl mx-auto prose prose-lg prose-blue text-gray-700">
          <p className="mb-6">
            These terms apply when you contact or engage Zyra Documents Clearance Services FZ-LLC
            ("Zyra," "we," "us") through this website, WhatsApp, phone, email or in person.
            By asking us to provide a service you agree to these terms.
          </p>

          <H2>Who we are</H2>
          <p className="mb-6">
            Zyra Documents Clearance Services FZ-LLC, trading as ZYRA Business Hub, is licensed by the
            Ras Al Khaimah Economic Zone Authority (RAKEZ), licence no. 47036317.
            <br />
            <strong>Registered office:</strong> CWEP8641, Compass Building, Al Shohada Road, Al Hamra
            Industrial Zone-FZ, Ras Al Khaimah, United Arab Emirates.
            <br />
            <strong>Contact:</strong>{' '}
            <a href="mailto:zyrabusinesshub@gmail.com" className="text-accent hover:underline">zyrabusinesshub@gmail.com</a>,{' '}
            <a href="tel:+971547824637" className="text-accent hover:underline">+971 54 782 4637</a>.
          </p>

          <H2>Our services</H2>
          <p className="mb-6">
            We provide document clearance and administrative support for UAE visa, Emirates ID,
            immigration, labour, company formation, PRO and attestation matters. We are a private
            service provider, not a government authority. The relevant public authorities alone
            decide eligibility, approvals, government fees and processing times. We cannot
            guarantee any approval or timeline.
          </p>

          <H2>Your responsibilities</H2>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>Give us accurate and complete information, and tell us promptly if anything changes.</li>
            <li>Only send documents you are entitled to share.</li>
            <li>Ask us for the right secure channel before sending sensitive documents.</li>
            <li>Never send passwords, one-time codes, bank details or card numbers in a chat message.</li>
          </ul>

          <H2>Quotations and payment</H2>
          <p className="mb-6">
            Before you commit, we give you a written quotation in AED. Check the amount, what it
            includes, its validity, government fees, any applicable taxes and any agreed discount.
            Government fees are set by the authorities and may change. Payment, cancellation and
            refund conditions are those stated in your written quotation or invoice; please ask us
            for them in writing before you pay. Government fees already paid to an authority are
            usually not refundable by that authority.
          </p>

          <H2>WhatsApp and automated replies</H2>
          <p className="mb-6">
            Our WhatsApp line may start with automated questions so we can route your enquiry to
            the right staff member. Reply <strong>0</strong> at any time to reach a person.
            Automated replies are for information only: they cannot approve a visa or guarantee a
            result, and they do not change your written quotation. Reply <strong>STOP</strong> to
            stop promotional messages.
          </p>

          <H2>Liability</H2>
          <p className="mb-6">
            We carry out our services with reasonable care and skill. We are not responsible for
            decisions, delays, fee changes or system outages of government authorities, or for
            losses caused by incomplete or inaccurate information given to us. Nothing in these
            terms limits any liability that cannot be limited under applicable UAE law.
          </p>

          <H2>Your privacy</H2>
          <p className="mb-6">
            How we handle your personal data is explained in our{' '}
            <Link href="/privacy-policy" className="text-accent hover:underline">Privacy Policy</Link>.
            To ask for a copy, correction or deletion of your data, see our{' '}
            <Link href="/data-deletion" className="text-accent hover:underline">Data Deletion Instructions</Link>.
          </p>

          <H2>Complaints and governing law</H2>
          <p className="mb-6">
            Send questions or complaints to{' '}
            <a href="mailto:zyrabusinesshub@gmail.com" className="text-accent hover:underline">zyrabusinesshub@gmail.com</a>{' '}
            and we will try to resolve them with you directly. These terms are governed by the laws
            of the United Arab Emirates as applied in the Emirate of Ras Al Khaimah.
          </p>

          <H2>Changes to these terms</H2>
          <p className="mb-6">
            We may update these terms from time to time. The "last updated" date above shows the
            latest version. The terms in force when you accepted your quotation apply to that service.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Terms;
