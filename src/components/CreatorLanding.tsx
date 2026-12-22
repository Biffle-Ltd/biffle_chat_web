import type { ReactNode } from "react";
import {
  BarChart3,
  CheckCircle,
  MessageCircle,
  Phone,
  Sparkles,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { usePlatformStats } from "../hooks/usePlatformStats";
import { formatCompactPlus, formatCompactRupees } from "../services/platformStats";
import { CountUp } from "./ui/externalcomponents";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface CreatorLandingProps {
  onNavigate: (page: string) => void;
}

const FEATURES = [
  {
    icon: Sparkles,
    title: "Multi-Format Content",
    copy: "Share stories, audio posts, images, and videos. Multiple formats to express your creativity.",
    points: ["Text stories & blogs", "Audio recordings", "Image galleries"],
  },
  {
    icon: MessageCircle,
    title: "1:1 Messaging",
    copy: "Connect directly with fans through private text messages and voice notes.",
    points: ["Private text chats", "Voice message replies", "Photo sharing"],
  },
  {
    icon: Phone,
    title: "Audio Calls",
    copy: "Host premium one-on-one audio calls with your most dedicated fans.",
    points: ["Scheduled call slots", "Premium pricing", "Call recordings option"],
  },
  {
    icon: BarChart3,
    title: "Real-time Analytics",
    copy: "Track your performance with detailed insights and engagement metrics.",
    points: ["Earnings dashboard", "Fan engagement stats", "Content performance"],
  },
  {
    icon: Wallet,
    title: "Instant Payouts",
    copy: "Keep 80% of your earnings with instant withdrawal to your bank account.",
    points: ["80% revenue share", "Daily withdrawals", "Multiple payout methods"],
  },
  {
    icon: TrendingUp,
    title: "Growth Tools",
    copy: "Built-in tools to help you discover new fans and grow your audience.",
    points: [
      "Featured creator spots",
      "Cross-promotion opportunities",
      "SEO-optimized profiles",
    ],
  },
];

export default function CreatorLanding({ onNavigate }: CreatorLandingProps) {
  const { snapshot, settled } = usePlatformStats();
  const earnings = snapshot ? formatCompactRupees(snapshot.payouts) : "";
  const activeCreators =
    snapshot && snapshot.activeCreators !== null
      ? formatCompactPlus(snapshot.activeCreators, "K")
      : "";

  return (
    <div className="min-h-screen">
      <section className="hero-crazy hero-creators">
        <div className="site-rail relative z-10 grid items-center gap-8 py-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12 lg:py-14">
          <div className="text-white">
            <h1 className="font-display text-4xl font-extrabold leading-[0.92] sm:text-6xl">
              Turn Your Passion Into{" "}
              <span className="text-[#f5d76e]">Profit</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">
              Join thousands of creators earning money by sharing stories, hosting
              conversations, and building meaningful connections with fans on
              Biffle.
            </p>
            <Button
              className="mt-7 h-12 rounded-full bg-[#27cdb1] px-8 text-base font-bold text-[#14081f] hover:bg-[#1fb59c]"
              onClick={() => onNavigate("creator-registration")}
            >
              Become a Creator
            </Button>
          </div>
          <div className="relative">
            <img
              src="/images/call-scene.jpg"
              alt=""
              className="h-56 w-full rounded-[1.75rem] object-cover sm:h-72"
            />
            <img
              src="/images/creator-portrait-2.jpg"
              alt=""
              className="absolute -bottom-4 left-3 h-24 w-[4.5rem] rounded-2xl object-cover ring-2 ring-[#14081f] sm:-left-4 sm:h-32 sm:w-24"
            />
          </div>
        </div>
      </section>

      <section className="border-b border-[#eadcf6] bg-[#fbf4ff] py-10">
        <div className="site-rail grid grid-cols-2 gap-6 md:grid-cols-4">
          <Stat
            value={activeCreators}
            settled={settled}
            fallback={<CountUp from={0} to={100} suffix="+" duration={2} />}
            label="Active Creators"
          />
          <Stat
            value={earnings}
            settled={settled}
            fallback={<CountUp from={0} to={5} prefix="₹" suffix="L+" duration={2.5} />}
            label="Total Earnings"
          />
          <div className="text-center">
            <div className="font-display text-3xl font-extrabold text-[#7a2be2]">
              <CountUp from={0} to={100} suffix="%" duration={2} />
            </div>
            <div className="mt-1 text-sm text-[#6b5a82]">Secure</div>
          </div>
          <div className="text-center">
            <div className="font-display text-3xl font-extrabold text-[#7a2be2]">
              <CountUp from={0} to={4.1} suffix="★" duration={2} />
            </div>
            <div className="mt-1 text-sm text-[#6b5a82]">Creator Rating</div>
          </div>
        </div>
      </section>

      <section className="bg-[#fbf4ff] py-10 sm:py-12">
        <div className="site-rail">
          <div className="mx-auto mb-8 max-w-3xl text-center">
            <h2 className="font-display text-4xl font-extrabold">
              Everything You Need to Succeed
            </h2>
            <p className="mt-3 text-lg text-[#6b5a82]">
              Powerful tools and features designed specifically for creators to
              monetize their content and grow their audience.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => (
              <Card key={feature.title} className="rounded-[1.5rem] border-[#eadcf6] bg-white shadow-none">
                <CardContent className="p-6">
                  <feature.icon className="mb-4 size-5 text-[#7a2be2]" />
                  <h3 className="font-display text-xl font-bold">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#6b5a82]">
                    {feature.copy}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {feature.points.map((point) => (
                      <li key={point} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="size-4 text-[#27cdb1]" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-10 sm:py-12">
        <div className="site-rail">
          <div className="mb-8 text-center">
            <h2 className="font-display text-4xl font-extrabold">
              Get Started in Minutes
            </h2>
            <p className="mt-3 text-lg text-[#6b5a82]">
              Simple onboarding process to get you earning quickly
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-4">
            {[
              {
                step: 1,
                title: "Create Account",
                description: "Sign up with your phone number and verify your identity",
              },
              {
                step: 2,
                title: "Set Up Profile",
                description: "Add your bio, photos, and showcase your talents",
              },
              {
                step: 3,
                title: "Start Sharing",
                description: "Upload your first story, audio, or content piece",
              },
              {
                step: 4,
                title: "Earn Coins",
                description: "Fans tip you and book interactions, you earn money",
              },
            ].map((step) => (
              <div key={step.step} className="rounded-[1.5rem] border border-[#eadcf6] bg-[#fbf4ff] p-5">
                <p className="font-display text-sm font-bold text-[#7a2be2]">
                  {step.step}
                </p>
                <h3 className="mt-3 font-display text-lg font-bold">{step.title}</h3>
                <p className="mt-2 text-sm text-[#6b5a82]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#fbf4ff] py-10 sm:py-12">
        <div className="site-rail">
          <div className="mb-8 text-center">
            <h2 className="font-display text-4xl font-extrabold">
              Creator Success Stories
            </h2>
            <p className="mt-3 text-lg text-[#6b5a82]">
              See how creators are earning on Biffle
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                name: "Storyteller Sarah",
                category: "Fiction Writer",
                earnings: "₹45,000/month",
                content:
                  "I share daily short stories and my fans love the personal touch. The audio calls have been amazing!",
                image: "/images/creator-portrait-1.jpg",
              },
              {
                name: "Podcast Raj",
                category: "Audio Creator",
                earnings: "₹80,000/month",
                content:
                  "Started with simple voice notes, now I'm hosting premium calls. Biffle changed my life!",
                image: "/images/creator-portrait-3.jpg",
              },
              {
                name: "Comedy Priya",
                category: "Entertainer",
                earnings: "₹60,000/month",
                content:
                  "My fans love my daily comedy skits. The direct feedback makes creating so much more fun.",
                image: "/images/creator-portrait-2.jpg",
              },
            ].map((creator) => (
              <Card key={creator.name} className="overflow-hidden rounded-[1.5rem] border-[#eadcf6]">
                <img src={creator.image} alt="" className="h-48 w-full object-cover" />
                <CardContent className="p-5">
                  <h3 className="font-display text-lg font-bold">{creator.name}</h3>
                  <p className="text-sm text-[#6b5a82]">{creator.category}</p>
                  <p className="mt-1 font-bold text-[#7a2be2]">{creator.earnings}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#3d2d52]">"{creator.content}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#14081f] py-12">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_90%_at_88%_0%,rgba(74,28,122,0.28),transparent_62%)]" />
        <div className="site-rail relative text-center text-white">
          <h2 className="font-display text-4xl font-extrabold">Ready to Start Earning?</h2>
          <p className="mx-auto mt-3 max-w-2xl text-lg text-white/80">
            Join thousands of creators who are already monetizing their passion on
            Biffle
          </p>
          <Button
            className="mt-6 h-12 rounded-full bg-[#27cdb1] px-8 text-base font-bold text-[#14081f] hover:bg-[#1fb59c]"
            onClick={() => onNavigate("creator-registration")}
          >
            Become a Creator Today
          </Button>
          <p className="mt-4 text-sm text-white/70">
            Free to join • Start earning immediately • 80% revenue share
          </p>
        </div>
      </section>
    </div>
  );
}

function Stat({
  value,
  settled,
  fallback,
  label,
}: {
  value: string;
  settled: boolean;
  fallback: ReactNode;
  label: string;
}) {
  return (
    <div className="text-center">
      {value ? (
        <div className="font-display text-3xl font-extrabold tabular-nums text-[#7a2be2]">
          {value}
        </div>
      ) : settled ? (
        <div className="font-display text-3xl font-extrabold text-[#7a2be2]">
          {fallback}
        </div>
      ) : (
        <div className="mx-auto mb-2 h-9 w-24 animate-pulse rounded-md bg-[#eadcf6]" />
      )}
      <div className="mt-1 text-sm text-[#6b5a82]">{label}</div>
    </div>
  );
}
