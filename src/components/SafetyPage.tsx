import {
  AlertTriangle,
  CheckCircle,
  Eye,
  FileText,
  Heart,
  Lock,
  Mail,
  Phone,
  Shield,
  Users,
  Zap,
} from "lucide-react";
import safetyData from "../constants/safety.json";
import ChildSafetyNotice from "./ChildSafetyNotice";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const SafetyPage = () => {
  const safetyFeatures = [
    {
      icon: Shield,
      title: "AI-Moderation",
      description: "Advanced AI systems scan content in real-time",
    },
    {
      icon: Users,
      title: "24/7 Human Team",
      description: "Dedicated moderators available round the clock",
    },
    {
      icon: Lock,
      title: "Secure Verification",
      description: "Multi-factor authentication & identity verification",
    },
    {
      icon: Eye,
      title: "Content Protection",
      description: "Watermarking and digital rights management",
    },
  ];

  const complianceItems = [
    { title: "Information Technology Act, 2000" },
    { title: "Bharatiya Nyaya Sanhita, 2023" },
    { title: "Consumer Protection Act, 2019" },
    { title: "PCI DSS Compliance" },
    { title: "GDPR Data Protection" },
  ];

  const getSectionIcon = (key: string) => {
    switch (key) {
      case "safetyMeasures":
        return Shield;
      case "complianceStandards":
        return FileText;
      case "reportingSystem":
        return AlertTriangle;
      case "userGuidelines":
        return Users;
      case "emergencyProcedures":
        return Zap;
      case "creatorSafety":
        return Heart;
      case "transparency":
        return Eye;
      case "contactInformation":
        return Phone;
      case "introduction":
      case "childSafety":
        return Shield;
      default:
        return Shield;
    }
  };

  return (
    <div className="min-h-screen">
      <section className="hero-crazy hero-safety">
        <div className="site-rail relative z-10 py-10 text-center text-white">
          <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-white/15">
            <Shield className="size-8" />
          </div>
          <h1 className="font-display text-4xl font-extrabold sm:text-6xl">
            Safety & <span className="text-[#f5d76e]">Compliance</span>
          </h1>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-white/85">
            Your safety is our top priority. We maintain the highest standards of
            security and compliance to protect our community.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {["24/7 Monitoring", "End-to-End Encryption", "Industry Leading"].map(
              (label) => (
                <Badge
                  key={label}
                  className="rounded-full bg-white/15 px-3 py-1 text-white hover:bg-white/15"
                >
                  {label}
                </Badge>
              ),
            )}
          </div>
        </div>
      </section>

      <section className="bg-[#fbf4ff] py-10">
        <div className="site-rail">
          <ChildSafetyNotice />
          <div className="mb-8 text-center">
            <h2 className="font-display text-4xl font-extrabold">Our Safety Measures</h2>
            <p className="mt-3 text-lg text-[#6b5a82]">
              Multiple layers of protection working together to keep our community safe
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {safetyFeatures.map((feature) => (
              <Card key={feature.title} className="rounded-[1.4rem] border-[#eadcf6]">
                <CardContent className="p-5 text-center">
                  <span className="mx-auto mb-3 flex size-12 items-center justify-center rounded-2xl bg-[#7a2be2] text-white">
                    <feature.icon className="size-6" />
                  </span>
                  <h3 className="font-display text-lg font-bold">{feature.title}</h3>
                  <p className="mt-2 text-sm text-[#6b5a82]">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-10">
        <div className="site-rail">
          <div className="mb-8 text-center">
            <h2 className="font-display text-4xl font-extrabold">Compliance Standards</h2>
            <p className="mt-3 text-lg text-[#6b5a82]">
              We adhere to the highest standards of compliance and regulatory requirements
            </p>
          </div>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {complianceItems.map((item) => (
              <div
                key={item.title}
                className="flex items-center gap-3 rounded-2xl bg-[#fbf4ff] px-4 py-3"
              >
                <CheckCircle className="size-5 text-[#27cdb1]" />
                <span className="font-medium">{item.title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#fbf4ff] py-10">
        <div className="site-rail">
          <div className="mb-8 text-center">
            <h2 className="font-display text-4xl font-extrabold">
              Safety Guidelines & Procedures
            </h2>
            <p className="mt-3 text-lg text-[#6b5a82]">
              Comprehensive information about our safety policies and procedures
            </p>
          </div>
          <div className="space-y-4">
            {Object.entries(safetyData.sections).map(([sectionKey, section]) => {
              if (sectionKey === "introduction" || sectionKey === "contactInformation") {
                return null;
              }
              const IconComponent = getSectionIcon(sectionKey);
              return (
                <Card key={sectionKey} className="rounded-[1.5rem] border-[#eadcf6]">
                  <CardContent className="p-5 sm:p-7">
                    <div className="mb-4 flex items-center gap-3">
                      <span className="rounded-xl bg-[#7a2be2] p-2 text-white">
                        <IconComponent className="size-5" />
                      </span>
                      <h3 className="font-display text-2xl font-bold">{section.title}</h3>
                    </div>
                    {section.content?.map((paragraph) => (
                      <p key={paragraph} className="mb-3 text-[15px] leading-relaxed text-[#3d2d52]">
                        {paragraph}
                      </p>
                    ))}
                    {"subsections" in section && section.subsections ? (
                      <div className="mt-4 grid gap-3 md:grid-cols-2">
                        {section.subsections.map((subsection, index) => {
                          if (typeof subsection === "string") {
                            return (
                              <div key={index} className="rounded-2xl bg-[#fbf4ff] p-4 text-sm">
                                {subsection}
                              </div>
                            );
                          }
                          return (
                            <div key={index} className="rounded-2xl bg-[#fbf4ff] p-4">
                              <h4 className="mb-2 font-semibold">{subsection.title}</h4>
                              {subsection.content?.map((item) => (
                                <p key={item} className="text-sm leading-relaxed text-[#6b5a82]">
                                  {item}
                                </p>
                              ))}
                            </div>
                          );
                        })}
                      </div>
                    ) : null}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-10">
        <div className="absolute inset-0 bg-[url('/images/safety-hero.jpg')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-[#2a0f4a]/75" />
        <div className="site-rail relative text-center text-white">
          <h2 className="font-display text-4xl font-extrabold">Need Help?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-white/80">
            Our safety team is here to help. Contact us anytime for support or to report concerns.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Mail, title: "General Support", value: "social@biffle.ai" },
              { icon: Phone, title: "Emergency", value: "24/7 In-App Reporting" },
              { icon: FileText, title: "Legal Matters", value: "legal@biffle.ai" },
              { icon: AlertTriangle, title: "Grievance Officer", value: "grievance@biffle.ai" },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl bg-white/10 p-5">
                <item.icon className="mx-auto mb-3 size-6 text-[#f5d76e]" />
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm text-white/75">{item.value}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-white/60">
            Last Updated: {safetyData.lastUpdated}
          </p>
        </div>
      </section>
    </div>
  );
};

export default SafetyPage;
