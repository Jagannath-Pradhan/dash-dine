import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getServerSession } from '@/lib/utils/auth';

export default async function LegalPage({ title, subtitle, sections, otherHref, otherLabel }) {
  const user = await getServerSession();

  return (
    <>
      <Navbar user={user} isScrolled={true} />

      <div className="min-h-screen bg-gray-50 pt-16">
        <section className="bg-linear-to-r from-orange-500 to-red-500 text-white">
          <div className="max-w-7xl mx-auto px-4 py-14 md:py-20">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">{title}</h1>
            <p className="text-lg max-w-2xl">{subtitle}</p>
            <p className="text-sm mt-4">Last updated: 29 December 2026</p>
          </div>
        </section>

        <div className="max-w-4xl mx-auto px-4 py-10 space-y-6">
          <p className="rounded-lg border border-orange-200 bg-orange-50 p-4 text-gray-800">
            DashDine is still in development. Orders and payments are simulated, so no food is
            delivered and no money is charged. Please do not enter real card or UPI details.
          </p>

          {sections.map(([heading, points]) => (
            <section key={heading} className="bg-white p-6 md:p-8 rounded-lg shadow-md">
              <h2 className="text-xl font-bold text-gray-900 mb-3">{heading}</h2>
              <ul className="list-disc pl-5 space-y-2 text-gray-600 leading-relaxed marker:text-orange-500">
                {points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </section>
          ))}

          <p className="text-gray-600">
            Questions or complaints? Contact Jagannath Pradhan at{' '}
            <a href="mailto:jagannathpradhan1221@gmail.com" className="text-orange-600 underline">
              jagannathpradhan1221@gmail.com
            </a>{' '}
            or +91 8338901176. Read our{' '}
            <Link href={otherHref} className="text-orange-600 underline">{otherLabel}</Link>.
          </p>
        </div>
      </div>

      <Footer />
    </>
  );
}