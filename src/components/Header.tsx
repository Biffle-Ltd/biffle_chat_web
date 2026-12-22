import { useState } from "react";
import { Menu } from "lucide-react";
import BiffleLogo from "./BiffleLogo";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

interface HeaderProps {
  currentPage?: string;
  onNavigate?: (page: string) => void;
  user?: { name?: string } | null;
  onLogout?: () => void;
}

const NAV = [
  { id: "home", label: "Home", match: ["/", "home"] },
  { id: "creators", label: "Creators", match: ["/creators", "creators"] },
  { id: "safety", label: "Safety", match: ["/safety", "safety"] },
  { id: "support", label: "Support", match: ["/support", "support"] },
] as const;

const DARK_HERO_PATHS = new Set(["/", "/creators", "/safety", "/support"]);

export default function Header({
  currentPage = "home",
  onNavigate,
  user,
  onLogout,
}: HeaderProps) {
  const [open, setOpen] = useState(false);
  const onDarkHero = DARK_HERO_PATHS.has(currentPage);

  const go = (page: string) => {
    onNavigate?.(page);
    setOpen(false);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b",
        onDarkHero
          ? "border-white/10 bg-[#14081f] text-white"
          : "border-[#eadcf6] bg-[#fbf4ff] text-[#14081f]"
      )}
    >
      <div className="site-rail flex h-[4.5rem] items-center gap-8">
        <button
          type="button"
          onClick={() => go("home")}
          aria-label="Biffle home"
          className="flex shrink-0 items-center gap-2.5 rounded-lg"
        >
          <BiffleLogo className="size-8 rounded-[0.7rem]" />
          <span className="font-display text-[1.15rem] font-extrabold tracking-tight">
            Biffle
          </span>
        </button>

        <nav
          className="hidden items-center gap-7 md:flex"
          aria-label="Primary"
        >
          {NAV.map((item) => {
            const active = (item.match as readonly string[]).includes(
              currentPage
            );
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative py-1 text-[0.95rem] font-medium transition-colors",
                  onDarkHero
                    ? active
                      ? "text-white"
                      : "text-white/65 hover:text-white"
                    : active
                      ? "text-[#14081f]"
                      : "text-[#6b5a82] hover:text-[#14081f]"
                )}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-[#7a2be2] transition-opacity",
                    active ? "opacity-100" : "opacity-0"
                  )}
                />
              </button>
            );
          })}
        </nav>

        <div className="ml-auto hidden items-center gap-5 md:flex">
          {user ? (
            <>
              <button
                type="button"
                onClick={() => go("coins")}
                className={cn(
                  "text-[0.95rem] font-medium transition-colors",
                  onDarkHero
                    ? "text-white/70 hover:text-white"
                    : "text-[#6b5a82] hover:text-[#14081f]"
                )}
              >
                Buy Coins
              </button>
              <span
                className={cn(
                  "max-w-[9rem] truncate text-sm",
                  onDarkHero ? "text-white/60" : "text-[#6b5a82]"
                )}
              >
                Hi, {user.name || "User"}
              </span>
              <button
                type="button"
                onClick={onLogout}
                className={cn(
                  "text-[0.95rem] font-medium transition-colors",
                  onDarkHero
                    ? "text-white/70 hover:text-white"
                    : "text-[#6b5a82] hover:text-[#14081f]"
                )}
              >
                Logout
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => go("login")}
              className={cn(
                "text-[0.95rem] font-medium transition-colors",
                onDarkHero
                  ? "text-white/70 hover:text-white"
                  : "text-[#6b5a82] hover:text-[#14081f]"
              )}
            >
              Login
            </button>
          )}
          <Button
            className={cn(
              "h-10 rounded-full px-5 text-sm font-semibold",
              onDarkHero
                ? "bg-[#fbf4ff] text-[#14081f] hover:bg-[#f5d76e] hover:text-[#14081f]"
                : "bg-[#14081f] text-white hover:bg-[#2a0f4a]"
            )}
            onClick={() => go("creator-registration")}
          >
            Become a Creator
          </Button>
        </div>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              variant="outline"
              size="icon"
              className={cn(
                "ml-auto rounded-full md:hidden",
                onDarkHero
                  ? "border-white/20 bg-white/10 text-white hover:bg-white/15 hover:text-white"
                  : "border-[#eadcf6] bg-white text-[#14081f]"
              )}
              aria-label="Open menu"
            >
              <Menu />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-[#fbf4ff]">
            <SheetHeader>
              <SheetTitle className="font-display text-left">Biffle</SheetTitle>
              <SheetDescription className="text-left">
                Chat, call, and earn with creators.
              </SheetDescription>
            </SheetHeader>
            <nav className="mt-6 flex flex-col gap-2" aria-label="Mobile">
              {NAV.map((item) => {
                const active = (item.match as readonly string[]).includes(
                  currentPage
                );
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => go(item.id)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "rounded-2xl px-4 py-3 text-left text-base font-medium",
                      active
                        ? "bg-[#14081f] text-white"
                        : "bg-white text-[#14081f]"
                    )}
                  >
                    {item.label}
                  </button>
                );
              })}
              {user ? (
                <>
                  <button
                    type="button"
                    onClick={() => go("coins")}
                    className="rounded-2xl bg-white px-4 py-3 text-left font-medium text-[#7a2be2]"
                  >
                    Buy Coins
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onLogout?.();
                      setOpen(false);
                    }}
                    className="rounded-2xl px-4 py-3 text-left text-[#6b5a82]"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => go("login")}
                  className="rounded-2xl bg-white px-4 py-3 text-left font-medium text-[#7a2be2]"
                >
                  Login
                </button>
              )}
              <Button
                className="mt-2 h-12 rounded-full bg-[#14081f] hover:bg-[#2a0f4a]"
                onClick={() => go("creator-registration")}
              >
                Become a Creator
              </Button>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
