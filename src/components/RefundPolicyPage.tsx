import React from "react";
import LegalDocument, { type LegalSection } from "./LegalDocument";
import LegalLayout from "./LegalLayout";

const refundPolicySections: LegalSection[] = [
  {
    title: "Biffle - Refund Policy",
    paragraphs: [
      "Last Updated: April 8, 2025",
      "",
      'This Refund Policy ("Policy") governs the terms under which Biffle.ai ("Company," "we," "us," or "our") processes refunds for subscription fees, in-app purchases, or other paid services ("Services"). By purchasing any Service, you ("User," "you") agree to comply with this Policy.',
    ],
  },
  {
    title: "1. GENERAL REFUND PRINCIPLES",
    subsections: [
      {
        subtitle: "1.1 Subscription Services:",
        paragraphs: [
          "All subscription fees (monthly/annual) are non-refundable, except where required by applicable law.",
          "Cancellation stops future charges but does not entitle you to a refund for the current billing cycle.",
        ],
      },
      {
        subtitle:
          "1.2 One-Time Purchases (e.g., tips, pay-per-view content, call credits):",
        paragraphs: ["These are final and non-refundable, unless:"],
        list: [
          "The transaction was fraudulent or unauthorized.",
          "The Service was not delivered due to a technical error on our part.",
        ],
      },
      {
        subtitle: "1.3 Free Trials & Promotional Offers:",
        paragraphs: [
          "If you cancel before a free trial ends, no charges apply.",
          "Failure to cancel results in automatic conversion to a paid subscription, subject to this Policy.",
        ],
      },
    ],
  },
  {
    title: "2. ELIGIBILITY FOR REFUND REQUESTS",
    subsections: [
      {
        subtitle: "2.1 Valid Refund Requests:",
        paragraphs: ["Refunds may be considered only in the following cases:"],
        list: [
          "Duplicate charges (accidental multiple payments for the same service).",
          "Service failure (e.g., paid content not accessible due to a verified platform error).",
          "Unauthorized transactions (fraudulent use of your payment method).",
        ],
      },
      {
        subtitle: "2.2 Non-Refundable Circumstances:",
        paragraphs: ["No refunds will be granted for:"],
        list: [
          "Change of mind or dissatisfaction with content quality.",
          "Partial usage of a subscription period.",
          "Violations of our Terms of Use leading to account suspension/termination.",
        ],
      },
    ],
  },
  {
    title: "3. REFUND REQUEST PROCESS",
    subsections: [
      {
        subtitle: "3.1 How to Request:",
        paragraphs: [
          "Submit a refund request within 1 day of the charge via social@biffle.ai with:",
        ],
        list: [
          "Transaction ID.",
          "Reason for the request.",
          "Supporting evidence (e.g., screenshots of errors).",
        ],
      },
      {
        subtitle: "3.2 Processing Time:",
        paragraphs: [
          "Approved refunds will be processed within 14 business days to the original payment method.",
          "Refunds may appear in your account per your bank/payment provider's processing times.",
        ],
      },
    ],
  },
  {
    title: "4. CHARGEBACKS & DISPUTES",
    subsections: [
      {
        subtitle: "4.1 Chargeback Policy:",
        paragraphs: [
          'Disputing charges via your bank ("chargeback") without first contacting us may result in:',
        ],
        list: ["Immediate account suspension.", "A ban from future purchases."],
      },
      {
        subtitle: "4.2 Resolution:",
        list: [
          "We will investigate chargebacks and may provide evidence of Service delivery.",
          "Users agree to cooperate with our inquiries to resolve disputes.",
        ],
      },
    ],
  },
  {
    title: "5. GOVERNING LAW & DISPUTES",
    paragraphs: [
      "In all cases, you agree that disputes will be subject to the laws of India and the courts of Delhi shall have exclusive jurisdiction over all such disputes. Any disputes shall be resolved through negotiation or binding arbitration, waiving class-action claims.",
    ],
  },
  {
    title: "CONTACT:",
    paragraphs: [
      "You may contact the Grievance Officer at any of the following:",
      "____________________________",
      "Email: social@biffle.ai",
      "Address: BIFFLE (Sofnics Tech Labs Pvt. Ltd.)",
      "    3rd Floor, B-12, Kh No.82/9, Mahavir Enclave",
      "    New Delhi, South West Delhi, Delhi, 110045",
      "",
      "Note - Kindly send all user related grievances to the above mentioned email ID, in order for us to process and resolve the same in an expeditious manner",
    ],
  },
];

const RefundPolicyPage: React.FC = () => {
  return (
    <LegalLayout
      kicker="Payments"
      title="Refund Policy"
      description="How Biffle handles subscription fees, coin purchases, and refund requests."
      variant="document"
    >
      <LegalDocument sections={refundPolicySections} />
    </LegalLayout>
  );
};

export default RefundPolicyPage;
