import { useEffect, useState, type ReactNode } from "react";
import { Coins, Download, Heart, Shield, Users } from "lucide-react";
import { CountUp } from "./ui/externalcomponents";
import {
  formatAsOfCaption,
  formatCompactPlus,
  formatCompactRupees,
  type PlatformStats,
} from "../services/platformStats";

const COUNT_UP_MS = 1600;

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

const numberClassName =
  "font-display text-2xl font-extrabold tracking-tight tabular-nums text-white sm:text-3xl";
const compactNumberClassName =
  "font-display text-xl font-extrabold tracking-tight tabular-nums text-white sm:text-2xl";

export default function HeroPlatformStats({
  snapshot,
  settled,
  compact = false,
}: {
  snapshot: PlatformStats | null;
  settled: boolean;
  compact?: boolean;
}) {
  const caption = snapshot
    ? formatAsOfCaption(snapshot.asOf)
    : settled
      ? "Real-time metrics"
      : "";

  return (
    <div
      className={`w-full rounded-[1.5rem] border border-white/20 bg-white/10 backdrop-blur-md ${
        compact ? "p-3 sm:p-4" : "rounded-[1.75rem] p-4 sm:p-5"
      }`}
      aria-busy={!settled}
    >
      <div className={`flex items-end justify-between gap-3 ${compact ? "mb-3" : "mb-4"}`}>
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-white/70">
            Live Platform Stats
          </p>
          <p className="mt-1 min-h-5 text-sm text-white/75">{caption}</p>
        </div>
      </div>
      {snapshot ? (
        <LiveTiles stats={snapshot} compact={compact} />
      ) : settled ? (
        <PlaceholderTiles compact={compact} />
      ) : (
        <LoadingTiles compact={compact} />
      )}
    </div>
  );
}

function tileGridClass(compact: boolean) {
  return compact ? "grid grid-cols-2 gap-2 sm:grid-cols-4" : "grid grid-cols-2 gap-3";
}

function LiveTiles({
  stats,
  compact,
}: {
  stats: PlatformStats;
  compact: boolean;
}) {
  return (
    <div className={tileGridClass(compact)}>
      <Tile
        compact={compact}
        icon={<Users className="size-4 text-[#f5d76e]" />}
        value={
          <RunningStat
            value={stats.creators}
            format={(next) => formatCompactPlus(next, "K")}
          />
        }
        label="Creators onboarded"
      />
      <Tile
        compact={compact}
        icon={<Heart className="size-4 text-[#f4c8f0]" />}
        value={
          <RunningStat
            value={stats.connections}
            format={formatCompactPlus}
          />
        }
        label="Connections"
      />
      <Tile
        compact={compact}
        icon={<Coins className="size-4 text-[#27cdb1]" />}
        value={
          <RunningStat value={stats.payouts} format={formatCompactRupees} />
        }
        label="Earned by creators"
      />
      <Tile
        compact={compact}
        icon={<Download className="size-4 text-white" />}
        value={<RunningStat value={stats.users} format={formatCompactPlus} />}
        label="Downloads"
      />
    </div>
  );
}

function RunningStat({
  value,
  format,
}: {
  value: number;
  format: (value: number) => string;
}) {
  const [shown, setShown] = useState(() =>
    prefersReducedMotion() ? value : 0,
  );

  useEffect(() => {
    if (prefersReducedMotion()) {
      setShown(value);
      return;
    }

    let cancelled = false;
    let frame = 0;
    let timer = 0;
    const started = performance.now();

    const stopScheduled = () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };

    const tick = (now: number) => {
      if (cancelled) return;
      stopScheduled();
      const progress = Math.min(Math.max(now - started, 0) / COUNT_UP_MS, 1);
      const eased = 1 - (1 - progress) ** 4;
      setShown(Math.max(0, Math.round(value * eased)));
      if (progress < 1) {
        frame = window.requestAnimationFrame(tick);
        timer = window.setTimeout(() => tick(performance.now()), 48);
      }
    };

    setShown(0);
    tick(started);

    return () => {
      cancelled = true;
      stopScheduled();
    };
  }, [value]);

  return (
    <>
      <span aria-hidden="true">{format(shown)}</span>
      <span className="sr-only">{format(value)}</span>
    </>
  );
}

function Tile({
  icon,
  value,
  label,
  compact,
}: {
  icon: ReactNode;
  value: ReactNode;
  label: string;
  compact: boolean;
}) {
  return (
    <div className={`min-w-0 rounded-2xl bg-black/20 ${compact ? "px-2.5 py-3" : "px-3 py-4"}`}>
      <div className={compact ? "mb-1.5" : "mb-2"}>{icon}</div>
      <p className={`${compact ? compactNumberClassName : numberClassName} mb-1 truncate`}>
        {value}
      </p>
      <p className="text-xs leading-snug text-white/75">{label}</p>
    </div>
  );
}

function LoadingTiles({ compact }: { compact: boolean }) {
  return (
    <div className={tileGridClass(compact)}>
      {["Creators onboarded", "Connections", "Earned by creators", "Downloads"].map(
        (label) => (
          <div
            key={label}
            className={`rounded-2xl bg-black/20 ${compact ? "px-2.5 py-3" : "px-3 py-4"}`}
          >
            <div className="mb-2 h-4 w-4 rounded-full bg-white/25" />
            <div className="mb-2 h-7 w-16 rounded-full bg-white/25 animate-pulse" />
            <p className="text-xs text-white/75">{label}</p>
          </div>
        ),
      )}
    </div>
  );
}

function PlaceholderTiles({ compact }: { compact: boolean }) {
  const pad = compact ? "px-2.5 py-3" : "px-3 py-4";
  const number = compact ? compactNumberClassName : numberClassName;
  return (
    <div className={tileGridClass(compact)}>
      <div className={`rounded-2xl bg-black/20 ${pad}`}>
        <Users className="mb-2 size-4 text-[#f5d76e]" />
        <p className={`${number} mb-1`}>
          <CountUp from={0} to={100} duration={2} className="inline" />+
        </p>
        <p className="text-xs text-white/75">Creators</p>
      </div>
      <div className={`rounded-2xl bg-black/20 ${pad}`}>
        <Heart className="mb-2 size-4 text-[#f4c8f0]" />
        <p className={`${number} mb-1`}>
          <CountUp from={0} to={10} duration={2} className="inline" />K+
        </p>
        <p className="text-xs text-white/75">Connections</p>
      </div>
      <div className={`rounded-2xl bg-black/20 ${pad}`}>
        <Coins className="mb-2 size-4 text-[#27cdb1]" />
        <p className={`${number} mb-1`}>
          ₹<CountUp from={0} to={5} duration={2} className="inline" />L+
        </p>
        <p className="text-xs text-white/75">Earned</p>
      </div>
      <div className={`rounded-2xl bg-black/20 ${pad}`}>
        <Shield className="mb-2 size-4 text-white" />
        <p className={`${number} mb-1`}>
          <CountUp from={0} to={100} duration={2} className="inline" />%
        </p>
        <p className="text-xs text-white/75">Secure</p>
      </div>
    </div>
  );
}
