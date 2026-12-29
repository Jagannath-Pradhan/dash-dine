import LegalPage from '@/components/LegalPage';

export const metadata = { title: 'Privacy Policy' };

const sections = [
  ['What we collect', [
    'Account: your name, email address, 10-digit phone number and password. Passwords are stored only in hashed form.',
    'Delivery addresses: recipient name, address, city, state, PIN code, phone number and whether it is home or work.',
    'Cart: the items, portions, add-ons and instructions you choose.',
  ]],
  ['How we use it', [
    'To create your account, keep you signed in, and show your cart and saved addresses at checkout.',
    'To answer your questions and protect the app from misuse.',
  ]],
  ['Cookies and browser storage', [
    'A sign-in cookie named "token" keeps you logged in for up to 7 days.',
    'Your browser’s local storage holds your cart, and session storage holds checkout details.',
    'We do not currently use advertising or analytics trackers.',
  ]],
  ['Sharing', [
    'We do not sell your personal information.',
    'Hosting and database providers process data to run the app. Some images load from Unsplash, which receives technical data such as your IP address.',
    'We may disclose information when the law requires it.',
  ]],
  ['Your choices', [
    'You can edit saved addresses, and delete them as long as one remains.',
    'To access, correct or delete your account and data, email us.',
    'We keep your data until you ask us to delete it, unless the law requires us to keep it longer.',
  ]],
  ['Security and children', [
    'We take reasonable steps to protect data, but no online service is completely secure.',
    'DashDine is meant for people aged 18 or older.',
  ]],
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      subtitle="What DashDine collects, why, and the choices you have."
      sections={sections}
      otherHref="/terms-and-conditions"
      otherLabel="Terms & Conditions"
    />
  );
}