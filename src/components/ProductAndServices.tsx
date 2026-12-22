import LegalLayout from "./LegalLayout";
import { Card, CardContent } from "@/components/ui/card";

export const ProductsServices = () => {
  const productsData = {
    title: "Product & Service Offerings",
    description:
      "At Biffle.ai, we specialize in short-form, conversational content designed for quick consumption, engagement, and entertainment. Our platform offers a rich variety of content formats—text, audio, and short video—curated and created by verified experts and premium creators. Fresh content is released daily, covering trending topics to keep users informed, entertained, and inspired.",
    sections: {
      contentCategories: {
        title: "Content Categories & Offerings",
        subsections: [
          {
            title: "1. Short Video Content (60-90 sec)",
            subsections: [
              "Bite-sized, high-impact videos designed for quick consumption:",
              "Expert Insights (Career tips, finance hacks, health advice)",
              "Trending News Recaps (IPL updates, Bollywood gossip, tech trends)",
              "Lifestyle & Travel (Quick travel guides, food trends, fashion tips)",
              "Astrology & Spirituality (Daily horoscopes, zodiac predictions)",
              "Motivational & Self-Improvement (Micro-lessons, productivity hacks)",
            ],
          },
          {
            title: "2. Premium Content Feed (Text, Audio, Video)",
            subsections: [
              "A daily refreshed feed offering exclusive content for subscribers:",
              "Text Snips (Quick-read articles, fun facts, Q&A with experts)",
              "Audio Bytes (Podcast-style snippets, motivational talks, storytelling)",
              "Interactive Videos (Polls, quizzes, live Q&A replays)",
            ],
          },
          {
            title: "3. Trending Conversational Categories",
            subsections: [
              "We cover the most engaging topics that users love:",
              "Astrology & Horoscopes – Daily predictions, planetary influences",
              "Bollywood & Entertainment – Gossip, movie reviews, celeb interviews",
              "Sports (IPL, Cricket, Football) – Match highlights, expert analysis",
              "Learning & Skill Building – Micro-courses, language tips, career advice",
              "Travel & Adventure – Hidden destinations, budget travel hacks",
              "Finance & Investing – Stock market updates, personal finance tips",
              "Health & Wellness – Quick workouts, mental health tips, diet guides",
            ],
          },
          {
            title: "4. Exclusive Creator-Led Experiences",
            subsections: [
              '"Ask Me Anything" (AMA) Sessions – Direct Q&A with experts',
              "Live audio-interactive discussions – 10-15 min live discussions on trending topics",
              "Personalized Recommendations – AI-driven content suggestions",
            ],
          },
        ],
      },
      whyChoose: {
        title: "Why Choose Biffle.ai?",
        content: [
          "✔ Daily Fresh Content – New uploads every day to keep you engaged",
          "✔ Multi-Format Consumption – Read, listen, or watch based on preference",
          "✔ Expert-Verified Quality – No misinformation, only trusted creators",
          "✔ Ad-Free Premium Experience – No distractions, just pure content",
          "✔ Interactive & Engaging – Polls, quizzes, and direct creator interactions",
        ],
      },
      conclusion: {
        title: "Get Started Today",
        description:
          "Whether you're looking for quick entertainment, expert knowledge, or cultural insights, Biffle.ai delivers meaningful short-form content that fits your lifestyle.",
      },
    },
    callToAction: "Subscribe Now – Stay Curious, Stay Engaged!",
    downloadPrompt: "Download the app now!",
  };

  return (
    <LegalLayout
      kicker="Product"
      title={productsData.title}
      description={productsData.description}
      introLabel="What Biffle offers"
    >
      <div className="mb-6 grid grid-cols-3 gap-2 overflow-hidden rounded-[1.5rem]">
        <img src="/images/creator-portrait-1.jpg" alt="" className="h-36 w-full object-cover sm:h-48" />
        <img src="/images/phone-home.png" alt="" className="h-36 w-full bg-[#14081f] object-contain sm:h-48" />
        <img src="/images/creator-portrait-3.jpg" alt="" className="h-36 w-full object-cover sm:h-48" />
      </div>
      <h2 className="mb-4 font-display text-2xl font-extrabold">
        {productsData.sections.contentCategories.title}
      </h2>
      <div className="grid gap-4 md:grid-cols-2">
        {productsData.sections.contentCategories.subsections.map((section) => (
          <Card key={section.title} className="rounded-[1.4rem] border-[#eadcf6]">
            <CardContent className="p-5">
              <h3 className="font-display text-lg font-bold">{section.title}</h3>
              <ul className="mt-3 space-y-2">
                {section.subsections.map((item) => (
                  <li key={item} className="text-[15px] leading-relaxed text-[#3d2d52]">
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
      <h2 className="mb-3 mt-8 font-display text-2xl font-extrabold">
        {productsData.sections.whyChoose.title}
      </h2>
      <ul className="space-y-2">
        {productsData.sections.whyChoose.content.map((item) => (
          <li key={item} className="rounded-2xl border border-[#eadcf6] bg-white px-4 py-3 text-[15px]">
            {item}
          </li>
        ))}
      </ul>
      <div className="mt-8 rounded-[1.5rem] bg-[#14081f] p-5 text-white">
        <h2 className="font-display text-xl font-bold">
          {productsData.sections.conclusion.title}
        </h2>
        <p className="mt-2 text-[15px] leading-relaxed text-white/80">
          {productsData.sections.conclusion.description}
        </p>
        <p className="mt-4 font-semibold text-[#f5d76e]">{productsData.callToAction}</p>
        <p className="text-[#f4c8f0]">{productsData.downloadPrompt}</p>
      </div>
    </LegalLayout>
  );
};

export default ProductsServices;
