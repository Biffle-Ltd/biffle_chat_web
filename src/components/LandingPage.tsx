import { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle,
  Coins,
  Heart,
  Shield,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { apiUri } from "../utility/constants";
import HeroPlatformStats from "./HeroPlatformStats";
import { usePlatformStats } from "../hooks/usePlatformStats";
import { formatLanguageLine } from "../services/platformStats";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface User {
  id: string;
  name: string;
  phone: string;
  email: string;
  user_type: "fan" | "creator";
  is_new_user: boolean;
  token: string;
}

interface LandingPageProps {
  onNavigate: (page: string) => void;
  user?: User | null;
}

export default function LandingPage({ onNavigate, user }: LandingPageProps) {
  const { snapshot, settled } = usePlatformStats();
  const languageLine = snapshot
    ? formatLanguageLine(snapshot.activeLanguages, snapshot.activeLanguageCount)
    : "";

  const defaultCoinPackIds = {
    starter_packs: ["starter_pack_15"],
    micropacks: ["coin_79", "coin_49", "coin_39", "coin_29", "coin_149"],
    isTrialPack: ["coin_100"],
    isBonusPack: ["coin_2000"],
  };

  const buildPlaceholderPacks = (ids: typeof defaultCoinPackIds) => {
    const flagSet = (arr: string[]) => new Set(arr);
    const trial = flagSet(ids.isTrialPack);
    const bonus = flagSet(ids.isBonusPack);
    const allIds = [
      ...ids.starter_packs,
      ...ids.micropacks,
      ...ids.isTrialPack.filter(
        (id) => !ids.starter_packs.includes(id) && !ids.micropacks.includes(id),
      ),
      ...ids.isBonusPack.filter(
        (id) => !ids.starter_packs.includes(id) && !ids.micropacks.includes(id),
      ),
    ];
    return allIds.map((id) => {
      const numeric = Number((id.match(/(\d+)/) || ["", "0"])[1]);
      return {
        id: `${id}`,
        coin_value: numeric || 0,
        amount: numeric || 0,
        isTrialPack: trial.has(id),
        isBonusPack: bonus.has(id),
      } as any;
    });
  };

  const [coinPacks, setCoinPacks] = useState<any[]>(
    buildPlaceholderPacks(defaultCoinPackIds),
  );
  const [isLoading, setIsLoading] = useState(true);

  const clearAuthData = () => {
    localStorage.removeItem("authToken");
    document.cookie = "authToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    document.cookie = "token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  };

  const validateTokenAndFetchData = async () => {
    const token = user ? user.token : localStorage.getItem("authToken");

    if (!token) {
      setCoinPacks(buildPlaceholderPacks(defaultCoinPackIds));
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch(
        `${apiUri}/api/v1/creator_center/details/get-coin-pack-details/`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const data = await response.json();

      if (response.ok && data.success && Array.isArray(data.data)) {
        setCoinPacks(data.data);
      } else {
        clearAuthData();
        setCoinPacks(buildPlaceholderPacks(defaultCoinPackIds));
      }
    } catch (error) {
      console.error("Error fetching coin packs:", error);
      clearAuthData();
      setCoinPacks(buildPlaceholderPacks(defaultCoinPackIds));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    validateTokenAndFetchData();
  }, [user]);

  return (
    <div className="min-h-screen">
      <section className="hero-crazy hero-home">
        <div className="site-rail relative z-10 grid w-full items-center gap-6 py-6 sm:gap-8 sm:py-12 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:grid-rows-[auto_auto] lg:gap-x-12 lg:gap-y-5 lg:py-14">
          <div className="flex flex-col items-start gap-3.5 sm:gap-5 lg:col-start-1 lg:row-start-1">
            <Badge className="rounded-full bg-white/15 px-3 py-1 text-white hover:bg-white/15">
              🇮🇳 India's #1 Creator Platform
            </Badge>
            <h1 className="font-display text-[2.15rem] font-extrabold leading-[0.94] tracking-tight sm:text-5xl lg:text-6xl">
              Join the Creators'{" "}
              <span className="text-[#f5d76e]">Movement</span>
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              Showcase your talent. Connect with{" "}
              <span className="font-semibold text-[#f4c8f0]">real fans</span>.
              Earn with{" "}
              <span className="font-semibold text-[#f5d76e]">Biffle coins</span>.
            </p>
            {languageLine ? (
              <p className="max-w-xl text-sm leading-relaxed text-white/70">
                {languageLine}
              </p>
            ) : null}
            <div className="flex w-full flex-wrap gap-1 sm:w-auto sm:gap-2">
              {[
                { icon: CheckCircle, label: "100% Secure" },
                { icon: Zap, label: "Instant Payouts" },
                { icon: TrendingUp, label: "Grow Your Brand" },
              ].map((item) => (
                <span
                  key={item.label}
                  className="inline-flex items-center justify-center gap-1 rounded-full bg-white/10 px-2 py-1.5 text-xs sm:gap-2 sm:px-3 sm:py-2 sm:text-sm"
                >
                  <item.icon className="size-3.5 shrink-0 text-[#f5d76e] sm:size-4" />
                  {item.label}
                </span>
              ))}
            </div>
            <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:gap-3">
              {user ? (
                <Button
                  className="h-12 w-full rounded-full bg-white px-7 text-base font-bold text-[#7a2be2] hover:bg-[#f5d76e] hover:text-[#14081f] sm:w-auto"
                  onClick={() => onNavigate("coins")}
                >
                  Buy Coins Now
                  <ArrowRight data-icon="inline-end" />
                </Button>
              ) : (
                <Button
                  asChild
                  className="h-12 w-full rounded-full bg-white px-6 text-base font-bold text-[#14081f] hover:bg-[#f5d76e] hover:text-[#14081f] sm:w-auto"
                >
                  <a
                    href="https://play.google.com/store/apps/details?id=ai.biffle"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src="/images/playstore.png"
                      alt=""
                      className="size-6"
                    />
                    Get it on Google Play
                  </a>
                </Button>
              )}
              <Button
                variant="outline"
                className="h-12 w-full rounded-full border-white/80 bg-[#14081f]/45 px-7 text-base font-bold text-white hover:bg-white hover:text-[#7a2be2] sm:w-auto"
                onClick={() => onNavigate("creator-registration")}
              >
                Become a Creator
              </Button>
            </div>
          </div>

          <div className="relative mx-auto flex w-full max-w-[17.5rem] items-center justify-center overflow-visible sm:max-w-sm lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-none">
            <div className="relative">
              <img
                src="/images/creator-portrait-1.jpg"
                alt=""
                className="absolute right-[calc(100%+0.4rem)] top-5 z-0 h-[4.5rem] w-12 rounded-[1rem] object-cover object-[center_18%] shadow-2xl ring-2 ring-white/20 sm:top-8 sm:h-32 sm:w-24 lg:hidden"
              />
              <img
                src="/images/phone-home.png"
                alt="Biffle app preview"
                className="relative z-10 mx-auto w-[168px] drop-shadow-[0_24px_48px_rgba(0,0,0,0.5)] sm:w-[250px] lg:w-[280px] xl:w-[320px]"
              />
              <img
                src="/images/creator-portrait-3.jpg"
                alt=""
                className="absolute left-[calc(100%+0.4rem)] top-12 z-0 h-16 w-12 rounded-[1rem] object-cover object-[center_16%] shadow-2xl ring-2 ring-white/20 sm:top-16 sm:h-28 sm:w-20 lg:hidden"
              />
            </div>
          </div>

          <div className="w-full lg:col-start-1 lg:row-start-2">
            <HeroPlatformStats snapshot={snapshot} settled={settled} compact />
          </div>
        </div>
      </section>

      <section className="bg-[#fbf4ff] py-10 sm:py-12">
        <div className="site-rail grid gap-6 lg:grid-cols-2">
          <Card className="overflow-hidden rounded-[1.75rem] border-0 shadow-[0_18px_50px_rgba(42,15,74,0.08)]">
            <img
              src="/images/call-scene.jpg"
              alt=""
              className="h-48 w-full object-cover"
            />
            <CardContent className="p-6 pt-6">
              <div className="mb-4 flex items-center gap-3">
                <span className="rounded-2xl bg-[#7a2be2] p-3 text-white">
                  <Sparkles className="size-6" />
                </span>
                <h3 className="font-display text-2xl font-extrabold">
                  Create & Monetise
                </h3>
              </div>
              <p className="mb-5 leading-relaxed text-[#6b5a82]">
                Upload stories, host audio calls, and connect directly with your
                audience. Keep up to 80% of your earnings and build lasting
                relationships with fans.
              </p>
              <ul className="mb-6 space-y-2 text-sm">
                {[
                  "Direct fan interactions",
                  "Multiple content formats",
                  "Real-time analytics",
                  "Instant payouts",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle className="size-4 text-[#27cdb1]" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button
                className="rounded-full bg-[#7a2be2] hover:bg-[#6a22c9]"
                onClick={() => onNavigate("creator-registration")}
              >
                Start Creating <ArrowRight />
              </Button>
            </CardContent>
          </Card>

          <Card className="overflow-hidden rounded-[1.75rem] border-0 shadow-[0_18px_50px_rgba(42,15,74,0.08)]">
            <div className="grid h-48 grid-cols-3 overflow-hidden">
              <img src="/images/creator-portrait-1.jpg" alt="" className="h-full min-h-0 w-full object-cover" />
              <img src="/images/creator-portrait-2.jpg" alt="" className="h-full min-h-0 w-full object-cover" />
              <img src="/images/creator-portrait-3.jpg" alt="" className="h-full min-h-0 w-full object-cover" />
            </div>
            <CardContent className="p-6 pt-6">
              <div className="mb-4 flex items-center gap-3">
                <span className="rounded-2xl bg-[#d946ef] p-3 text-white">
                  <Heart className="size-6" />
                </span>
                <h3 className="font-display text-2xl font-extrabold">
                  Discover & Engage
                </h3>
              </div>
              <p className="mb-5 leading-relaxed text-[#6b5a82]">
                Browse amazing creators, purchase Biffle coins, and enjoy
                exclusive one-on-one interactions through chats, voice notes,
                and audio calls.
              </p>
              <ul className="mb-6 space-y-2 text-sm">
                {[
                  "Exclusive content access",
                  "Private conversations",
                  "Voice & audio calls",
                  "Safe & secure platform",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle className="size-4 text-[#27cdb1]" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button
                className="rounded-full bg-[#27cdb1] text-[#14081f] hover:bg-[#1fb59c]"
                onClick={() => onNavigate("login")}
              >
                Explore Creators <ArrowRight />
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="relative overflow-hidden py-10 sm:py-12">
        <div className="absolute inset-0 bg-[url('/images/coins-bg.jpg')] bg-cover bg-center opacity-20" />
        <div className="site-rail relative">
          <div className="mx-auto mb-8 max-w-3xl text-center">
            <h2 className="font-display text-4xl font-extrabold">
              How Biffle Coins Work
            </h2>
            <p className="mt-3 text-lg text-[#6b5a82]">
              Biffle coins are virtual tokens pegged to the rupee — one coin
              equals ₹1. Purchase coin packs for better value and start
              connecting with creators instantly.
            </p>
          </div>
          <div className="mb-8 grid gap-4 md:grid-cols-3">
            {[
              {
                icon: Coins,
                title: "Buy Coins",
                copy: "Choose from multiple coin packages with attractive discounts for bulk purchases.",
              },
              {
                icon: Users,
                title: "Connect with Creators",
                copy: "Use coins to tip creators, send messages, or book exclusive one-on-one sessions.",
              },
              {
                icon: Zap,
                title: "Enjoy Exclusive Interactions",
                copy: "Experience personalized content, private chats, and direct audio conversations.",
              },
            ].map((item) => (
              <Card key={item.title} className="rounded-[1.5rem] border-[#eadcf6]">
                <CardContent className="p-6 text-center">
                  <span className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-[#7a2be2] text-white">
                    <item.icon className="size-6" />
                  </span>
                  <h3 className="font-display text-xl font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#6b5a82]">
                    {item.copy}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="rounded-[1.75rem] bg-white/80 p-5 shadow-[0_18px_50px_rgba(42,15,74,0.08)] sm:p-8">
            <h3 className="mb-6 text-center font-display text-2xl font-extrabold">
              Popular Coin Packages
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {isLoading ? (
                <div className="col-span-full flex items-center justify-center py-8 text-[#6b5a82]">
                  <div className="mr-3 size-8 animate-spin rounded-full border-b-2 border-[#7a2be2]" />
                  Loading coin packages...
                </div>
              ) : coinPacks.length > 0 ? (
                coinPacks.map((pack) => (
                  <button
                    key={pack.id}
                    type="button"
                    onClick={() => onNavigate(user ? "coins" : "login")}
                    className={`relative rounded-[1.4rem] border bg-white p-5 text-center ${
                      pack.isBonusPack
                        ? "border-[#7a2be2] shadow-[0_12px_30px_rgba(122,43,226,0.18)]"
                        : "border-[#eadcf6]"
                    }`}
                  >
                    {pack.isBonusPack ? (
                      <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full">
                        Bonus Pack
                      </Badge>
                    ) : null}
                    <Coins className="mx-auto mb-3 size-7 text-[#7a2be2]" />
                    <h4 className="font-display text-2xl font-extrabold">
                      {pack.coin_value} Coins
                    </h4>
                    <p className="mt-1 text-3xl font-extrabold text-[#7a2be2]">
                      ₹{pack.amount}
                    </p>
                    <p className="mb-4 mt-1 text-sm font-medium text-[#1f8f7c]">
                      {pack.isTrialPack ? "Trial Pack" : ""}
                    </p>
                    <span className="inline-flex h-10 w-full items-center justify-center rounded-full bg-[#7a2be2] text-sm font-semibold text-white">
                      {user ? "Buy Coins" : "Login"}
                    </span>
                  </button>
                ))
              ) : (
                <div className="col-span-full py-8 text-center">
                  <p className="mb-4 text-[#6b5a82]">No coin packages available</p>
                  <Button onClick={() => onNavigate("login")}>
                    Login to view packages
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#fbf4ff] py-10 sm:py-12">
        <div className="site-rail">
          <div className="mb-8 text-center">
            <h2 className="font-display text-4xl font-extrabold">
              Trusted by Thousands
            </h2>
            <p className="mt-3 text-lg text-[#6b5a82]">
              Your safety and security are our top priorities
            </p>
          </div>
          <div className="mb-8 flex flex-wrap justify-center gap-3">
            {[
              { icon: Shield, label: "PCI DSS Compliant" },
              { icon: CheckCircle, label: "SSL Secured" },
              { icon: Star, label: "4.1★ Rating" },
              { icon: TrendingUp, label: "₹5L+ Processed" },
            ].map((item) => (
              <span
                key={item.label}
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium shadow-sm"
              >
                <item.icon className="size-4 text-[#7a2be2]" />
                {item.label}
              </span>
            ))}
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                name: "Priya S.",
                role: "Content Creator",
                image: "/images/creator-portrait-1.jpg",
                content:
                  "Biffle helped me monetize my storytelling passion. The direct connection with fans is incredible!",
              },
              {
                name: "Arjun K.",
                role: "Fan",
                image: "/images/creator-portrait-3.jpg",
                content:
                  "Love the personal interactions with creators. The coin system is transparent and fair.",
              },
              {
                name: "Meera R.",
                role: "Content Creator",
                image: "/images/creator-portrait-2.jpg",
                content:
                  "Best platform for creators! Easy to use, great payouts, and amazing community support.",
              },
            ].map((testimonial) => (
              <Card key={testimonial.name} className="rounded-[1.5rem] border-[#eadcf6]">
                <CardContent className="p-6">
                  <div className="mb-4 flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-4 fill-[#f5d76e] text-[#f5d76e]" />
                    ))}
                  </div>
                  <p className="mb-5 text-[#3d2d52]">"{testimonial.content}"</p>
                  <div className="flex items-center gap-3">
                    <img
                      src={testimonial.image}
                      alt=""
                      className="size-11 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-[#6b5a82]">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
