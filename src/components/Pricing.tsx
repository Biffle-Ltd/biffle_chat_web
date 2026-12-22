import LegalLayout from "./LegalLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const PricingPage = () => {
  const pricingData = {
    title: "Pricing for Service Offerings",
    description:
      "At Biffle.ai, we offer flexible monetization options to cater to different user preferences—whether they want pay-as-you-go access, premium subscriptions, or free trials. Our model ensures sustainable revenue while delivering high-value content to our users.",
    sections: {
      tieredPlans: {
        title: "Tiered Subscription Plans",
        subsections: [
          {
            title: "Free Tier (Ad-Supported)",
            content: [
              "Access to limited content (limited daily posts)",
              "Advertisements between content",
              "No direct creator interactions",
              "Price: INR 1 (for registration)",
            ],
          },
          {
            title: "Premium Subscription (Ad-Free + Full Access)",
            description:
              "Unlimited content (text, audio, priority chats), Early access to trending topics, Exclusive AMAs & live sessions, Personalized recommendations",
            content: [
              "Monthly: INR 299/month",
              "Quarterly: INR 699/quarter",
              "Annual: INR 2,999/year",
              "Free 7-day trial available for first-time users",
            ],
          },
        ],
      },
      coinSystem: {
        title: "Coin-Based System (Microtransactions for Premium Features)",
        description: 'Users can purchase "Biffle Coins" to unlock:',
        content: [
          "Exclusive one-on-one creator Q&As (50-100 coins per chat)",
          "Premium short videos (10-30 coins per unlock)",
          "Tip your favorite creators (Supports direct monetization)",
          "Early access to live sessions (20-50 coins)",
        ],
        subsections: [
          {
            title: "Coin Pricing",
            content: [
              "100 Coins – INR 99",
              "300 Coins – INR 249",
              "1000 Coins – INR 699",
              "2500 Coins – INR 1,499",
            ],
          },
        ],
      },
    },
    lastUpdated: new Date().toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
  };

  return (
    <LegalLayout
      kicker="Pricing"
      title={pricingData.title}
      description={pricingData.description}
      introLabel="Plans and coin packs"
    >
      <div className="mb-6 overflow-hidden rounded-[1.5rem]">
        <img src="/images/coins-bg.jpg" alt="" className="h-40 w-full object-cover sm:h-52" />
      </div>
      <h2 className="mb-4 font-display text-2xl font-extrabold">
        {pricingData.sections.tieredPlans.title}
      </h2>
      <div className="grid gap-4 md:grid-cols-2">
        {pricingData.sections.tieredPlans.subsections.map((plan) => (
          <Card key={plan.title} className="rounded-[1.4rem] border-[#eadcf6]">
            <CardContent className="p-5">
              <h3 className="font-display text-lg font-bold">{plan.title}</h3>
              {"description" in plan && plan.description ? (
                <p className="mt-2 text-[15px] text-[#3d2d52]">{plan.description}</p>
              ) : null}
              <ul className="mt-3 space-y-2">
                {plan.content.map((item) => (
                  <li
                    key={item}
                    className={`text-[15px] ${
                      item.includes("INR") ? "font-semibold text-[#1f8f7c]" : "text-[#3d2d52]"
                    }`}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
      <h2 className="mb-3 mt-8 font-display text-2xl font-extrabold">
        {pricingData.sections.coinSystem.title}
      </h2>
      <p className="mb-3 text-[15px] text-[#3d2d52]">
        {pricingData.sections.coinSystem.description}
      </p>
      <ul className="mb-4 space-y-2">
        {pricingData.sections.coinSystem.content.map((item) => (
          <li key={item} className="rounded-2xl border border-[#eadcf6] bg-white px-4 py-3 text-[15px]">
            {item}
          </li>
        ))}
      </ul>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {pricingData.sections.coinSystem.subsections[0].content.map((item) => (
          <div key={item} className="rounded-2xl bg-[#14081f] p-4 text-center text-white">
            <Badge className="mb-2 rounded-full bg-[#f5d76e] text-[#14081f] hover:bg-[#f5d76e]">
              Coins
            </Badge>
            <p className="text-sm font-semibold">{item}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-[1.4rem] bg-[#e9fbf7] p-4 text-center font-medium text-[#1f8f7c]">
        🎉 Start with our Free 7-day Premium Trial!
      </div>
      <p className="mt-6 text-center text-sm text-[#6b5a82]">
        Last Updated: {pricingData.lastUpdated}
      </p>
    </LegalLayout>
  );
};

export default PricingPage;
