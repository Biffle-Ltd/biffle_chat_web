import { Heart, Shield, Sparkles, Users } from "lucide-react";
import LegalLayout from "./LegalLayout";
import { Card, CardContent } from "@/components/ui/card";

const AboutUs = () => {
  const aboutUs = {
    heading: "About Us",
    tagline: "Connecting Worlds, One Call at a Time",
    introduction:
      "At Biffle, we're redefining digital connections by bringing creators and fans together through meaningful one-on-one interactions. Born from the belief that authentic connections matter, our platform bridges the gap between individuals seeking inspiration and the creators who inspire them.",
    mission: {
      heading: "Our Mission",
      content:
        "We're on a mission to create a vibrant ecosystem where genuine human connections flourish. Biffle provides a safe, secure, and engaging environment for users to connect with creators, influencers, and experts across the globe through personalized video interactions, direct messaging, and exclusive content.",
    },
    uniqueValue: {
      heading: "What Makes Us Different",
      content:
        "Unlike traditional social platforms that prioritize mass engagement, Biffle focuses on quality connections. Our platform empowers creators to share their knowledge, talents, and perspectives while allowing fans to enjoy personalized experiences that simply aren't possible elsewhere.",
      features: [
        "✅ Verified & Trusted Experts – Every creator on Biffle.ai is carefully vetted to ensure credibility and quality.",
        "✅ Safe & Secure Interactions – We prioritize user safety with robust moderation and privacy controls.",
        "✅ Meaningful Engagement – Beyond passive content consumption, we foster real conversations and learning experiences.",
        "✅ Global & Diverse Perspectives – Connect with professionals and creators from different cultures, industries, and fields.",
        "✅ Premium, Ad-Free Experience – Focus on high-value content without distractions.",
      ],
    },
    forCreators: {
      heading: "For Creators",
      content:
        "Biffle provides creators with innovative ways to monetize their expertise and build deeper relationships with their audience. Our platform offers multiple revenue streams through private calls, exclusive content, live streaming, and direct fan support via tips and gifts.",
    },
    forUsers: {
      heading: "For Users",
      content:
        "Whether you're seeking inspiration, entertainment, learning opportunities, or meaningful connections, Biffle gives you unprecedented access to the creators who matter to you. Our premium membership unlocks a world of exclusive benefits, from discounted call rates to priority messaging access.",
    },
    community: {
      heading: "Join Our Community",
      content:
        "Biffle is more than a platform—it's a growing community of passionate individuals sharing knowledge, inspiration, and authentic moments. We invite you to experience the future of social connection, where every interaction has the potential to inspire, educate, and transform.",
    },
    slogan: "Biffle: Where connections become conversations.",
  };

  return (
    <LegalLayout
      kicker="Company"
      title={aboutUs.heading}
      description={aboutUs.tagline}
      introLabel="The Biffle story"
    >
      <div className="mb-6 overflow-hidden rounded-[1.5rem]">
        <img
          src="/images/about-hero.jpg"
          alt=""
          className="h-52 w-full object-cover sm:h-72"
        />
      </div>
      <p className="mb-6 text-[15px] leading-relaxed text-[#3d2d52]">
        {aboutUs.introduction}
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {[
          { icon: Sparkles, title: aboutUs.mission.heading, copy: aboutUs.mission.content },
          { icon: Shield, title: aboutUs.uniqueValue.heading, copy: aboutUs.uniqueValue.content },
          { icon: Users, title: aboutUs.forCreators.heading, copy: aboutUs.forCreators.content },
          { icon: Heart, title: aboutUs.forUsers.heading, copy: aboutUs.forUsers.content },
        ].map((item) => (
          <Card key={item.title} className="rounded-[1.4rem] border-[#eadcf6]">
            <CardContent className="p-5">
              <item.icon className="mb-3 size-5 text-[#7a2be2]" />
              <h2 className="font-display text-xl font-bold">{item.title}</h2>
              <p className="mt-2 text-[15px] leading-relaxed text-[#3d2d52]">
                {item.copy}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
      <ul className="mt-6 space-y-2">
        {aboutUs.uniqueValue.features.map((feature) => (
          <li key={feature} className="rounded-2xl border border-[#eadcf6] bg-white px-4 py-3 text-[15px] text-[#3d2d52]">
            {feature}
          </li>
        ))}
      </ul>
      <div className="mt-6 rounded-[1.5rem] bg-[#14081f] p-5 text-white">
        <h2 className="font-display text-xl font-bold">{aboutUs.community.heading}</h2>
        <p className="mt-2 text-[15px] leading-relaxed text-white/80">
          {aboutUs.community.content}
        </p>
        <p className="mt-4 font-display text-lg italic text-[#f5d76e]">
          {aboutUs.slogan}
        </p>
      </div>
    </LegalLayout>
  );
};

export default AboutUs;
