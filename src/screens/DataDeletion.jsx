import React from 'react';
import Link from 'next/link';

const H2 = ({ children }) => (
  <h2 className="text-2xl font-bold text-primary mt-8 mb-4">{children}</h2>
);

const DataDeletion = () => {
  return (
    <div className="data-deletion-page pt-24 pb-16">
      <section className="bg-white py-16 mb-8 border-b border-gray-100">
        <div className="container text-center">
          <h1 className="heading-1 mb-4">Data Deletion <span className="text-accent">Instructions</span></h1>
          <p className="text-lead max-w-2xl mx-auto">Last updated: December 21, 2026</p>
        </div>
      </section>

      <section className="section pt-0">
        <div className="container max-w-4xl mx-auto prose prose-lg prose-blue text-gray-700">
          <p className="mb-6">
            You can ask Zyra Documents Clearance Services FZ-LLC to give you a copy of, correct, or
            delete the personal data we hold about you, including data from conversations with us on
            WhatsApp. This page explains how.
          </p>

          <H2>How to make a request</H2>
          <ol className="list-decimal pl-6 mb-6 space-y-2">
            <li>
              Email{' '}
              <a href="mailto:zyrabusinesshub@gmail.com?subject=Data%20deletion%20request" className="text-accent hover:underline">zyrabusinesshub@gmail.com</a>{' '}
              with the subject "Data deletion request", <strong>or</strong> send the message
              "Delete my data" to the ZYRA WhatsApp number you contacted.
            </li>
            <li>Tell us whether you want a copy, a correction or deletion, and the phone number you used with us.</li>
            <li>
              Do <strong>not</strong> attach identity documents, passwords or financial details. To protect
              you, we may ask you to confirm the request from the original phone number.
            </li>
          </ol>

          <H2>What happens next</H2>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li>We confirm that we received your request.</li>
            <li>An administrator checks your identity and which records are covered.</li>
            <li>
              For an approved deletion we remove or anonymise your contact details, message content,
              shared files and internal notes in our customer system.
            </li>
            <li>We tell you the outcome, including anything we must keep and why.</li>
          </ul>
          <p className="mb-6">We aim to complete requests within 30 days.</p>

          <H2>What we may have to keep</H2>
          <p className="mb-6">
            Some records must be kept for legal, tax or accounting reasons, or to handle an active
            application with a government authority — for example invoices and payment records. We
            keep only what is required and delete it when the obligation ends. Backups are
            overwritten on their normal cycle.
          </p>

          <H2>Data held by WhatsApp</H2>
          <p className="mb-6">
            WhatsApp (Meta) keeps its own copy of messages and account data under its own{' '}
            <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">privacy policy</a>.
            We cannot delete data held by WhatsApp; you can manage it in your WhatsApp settings.
          </p>

          <H2>Stopping messages only</H2>
          <p className="mb-6">
            If you only want to stop promotional messages, reply <strong>STOP</strong> on WhatsApp.
            This changes your message preference but does not delete your history.
          </p>

          <p className="mb-6">
            More details are in our{' '}
            <Link href="/privacy-policy" className="text-accent hover:underline">Privacy Policy</Link> and{' '}
            <Link href="/terms" className="text-accent hover:underline">Terms of Service</Link>.
          </p>
        </div>
      </section>
    </div>
  );
};

export default DataDeletion;
