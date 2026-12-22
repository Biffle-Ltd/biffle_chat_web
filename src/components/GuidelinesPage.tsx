import React from "react";
import GenericPage from "./GenericComponent";
import ChildSafetyNotice from "./ChildSafetyNotice";
import guidelinesData from "../constants/guidelines.json";
import LegalLayout from "./LegalLayout";

const GuidelinesPage: React.FC = () => {
  return (
    <LegalLayout
      kicker="Community"
      title="Community Guidelines"
      description="The standards that keep Biffle conversations safe, respectful, and 18+."
      variant="document"
    >
      <ChildSafetyNotice />
      <GenericPage termsData={guidelinesData} title="Community Guidelines" />
    </LegalLayout>
  );
};

export default GuidelinesPage;
