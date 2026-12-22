import React from "react";
import GenericPage from "./GenericComponent";
import privacyData from "../constants/privacy.json";
import LegalLayout from "./LegalLayout";

const PrivacyPage: React.FC = () => {
  return (
    <LegalLayout
      kicker="Privacy"
      title="Privacy Policy"
      description="How Biffle collects, stores, and protects your information."
      variant="document"
    >
      <GenericPage termsData={privacyData} title="Privacy Policy" />
    </LegalLayout>
  );
};

export default PrivacyPage;
