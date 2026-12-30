import LegalPage from '@/components/LegalPage';

export const metadata = { title: 'Terms & Conditions' };

const sections = [
  ['Your account', [
    'You must be 18 or older, give accurate details and keep your password private.',
    'We may suspend accounts used for fake orders, fraud or attempts to break the app.',
  ]],
  ['Menu and prices', [
    'DashDine offers vegetarian food. Prices are in Indian rupees and items may be unavailable.',
    'Food may contain allergens such as dairy, nuts or gluten. Ask us before ordering if you have an allergy.',
  ]],
  ['Charges', [
    'Delivery costs ₹40 and is free when the item total is ₹399 or more.',
    'A packaging charge of ₹10 applies. Your cart shows the total before you continue.',
  ]],
  ['Coupons', [
    'Each coupon has its own minimum order and maximum discount, shown in the coupon window.',
    'One coupon can be applied to an order. Coupons may change or end.',
  ]],
  ['Delivery, cancellations and refunds', [
    'Delivery times are estimates.',
    'To cancel or report a wrong or damaged order, call or email us as soon as possible.',
    'While payments are simulated, no refunds arise. Refund rules will be published before real payments begin.',
  ]],
  ['Law and changes', [
    'Indian law applies, and your rights as a consumer are not affected by these terms.',
    'We may update these terms. The date above shows the latest version.',
  ]],
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      subtitle="The rules for using DashDine."
      sections={sections}
      otherHref="/privacy-policy"
      otherLabel="Privacy Policy"
    />
  );
}