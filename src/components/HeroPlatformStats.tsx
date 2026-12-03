import { useEffect, useState, type ReactNode } from "react";
import { Coins, Download, Heart, Shield, Users } from "lucide-react";
import { apiUri } from "../utility/constants";
import { CountUp } from "./ui/externalcomponents";
import {
  fetchPlatformStats,
  formatAsOfCaption,
  formatCompactPlus,
  formatCompactRupees,
  type PlatformStats,
} from "../services/platformStats";

const numberClassName =
  "text-base sm:text-2xl lg:text-[1.35rem] xl:text-[1.7rem] font-bold tracking-tight tabular-nums text-white leading-none whitespace-nowrap";

const iconClassName = "h-8 w-8 sm:h-10 sm:w-10";

export default function HeroPlatformStats() {
  const [snapshot, setSnapshot] = useState<PlatformStats | null>(null);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    let cancelled = false;
    fetchPlatformStats(apiUri, controller.signal).then((stats) => {
      if (cancelled) return;
      setSnapshot(stats);
      setSettled(true);
    });
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, []);

  const caption = snapshot
    ? formatAsOfCaption(snapshot.asOf)
    : settled
      ? "Real-time metrics"
      : "";

  return (
    <div className="relative min-w-0">
      <div className="absolute -top-6 -right-6 w-72 h-72 bg-yellow-400/20 rounded-full blur-2xl"></div>
      <div className="absolute -bottom-6 -left-6 w-64 h-64 bg-pink-400/20 rounded-full blur-2xl"></div>

      <div
        className="relative bg-white/10 backdrop-blur-md rounded-3xl p-5 sm:p-8 shadow-2xl border border-white/20"
        aria-busy={!settled}
      >
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-white mb-2">Live Platform Stats</h3>
          <p className="text-purple-200 text-sm min-h-5">{caption}</p>
        </div>

        {snapshot ? (
          <LiveTiles stats={snapshot} />
        ) : settled ? (
          <PlaceholderTiles />
        ) : (
          <LoadingTiles />
        )}
      </div>
    </div>
  );
}

function LiveTiles({ stats }: { stats: PlatformStats }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-6">
      <Tile
        well="bg-gradient-to-br from-yellow-400/20 to-yellow-500/10"
        icon={<Users className={`${iconClassName} text-yellow-300 mx-auto mb-3`} />}
        value={formatCompactPlus(stats.creators, "K")}
        label="Creators onboarded"
        labelClassName="text-yellow-100"
      />
      <Tile
        well="bg-gradient-to-br from-pink-400/20 to-pink-500/10"
        icon={<Heart className={`${iconClassName} text-pink-300 mx-auto mb-3`} />}
        value={formatCompactPlus(stats.connections)}
        label="Connections"
        labelClassName="text-pink-100"
      />
      <Tile
        well="bg-gradient-to-br from-green-400/20 to-green-500/10"
        icon={<Coins className={`${iconClassName} text-green-300 mx-auto mb-3`} />}
        value={formatCompactRupees(stats.payouts)}
        label="Earned by creators"
        labelClassName="text-green-100"
      />
      <Tile
        well="bg-gradient-to-br from-blue-400/20 to-blue-500/10"
        icon={<Download className={`${iconClassName} text-blue-300 mx-auto mb-3`} />}
        value={formatCompactPlus(stats.users)}
        label="Downloads"
        labelClassName="text-blue-100"
      />
    </div>
  );
}

function Tile({
  well,
  icon,
  value,
  label,
  labelClassName,
}: {
  well: string;
  icon: ReactNode;
  value: string;
  label: string;
  labelClassName: string;
}) {
  return (
    <div
      className={`${well} rounded-2xl px-2 py-5 sm:px-3 sm:py-6 text-center min-w-0 overflow-hidden transform hover:scale-105 transition-transform duration-300`}
    >
      {icon}
      <p className={`${numberClassName} mb-2`}>{value}</p>
      <p className={`${labelClassName} text-sm leading-snug`}>{label}</p>
    </div>
  );
}

function LoadingTiles() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-6">
      <LoadingTile
        well="bg-gradient-to-br from-yellow-400/20 to-yellow-500/10"
        icon={<Users className={`${iconClassName} text-yellow-300 mx-auto mb-3`} />}
        label="Creators onboarded"
        labelClassName="text-yellow-100"
      />
      <LoadingTile
        well="bg-gradient-to-br from-pink-400/20 to-pink-500/10"
        icon={<Heart className={`${iconClassName} text-pink-300 mx-auto mb-3`} />}
        label="Connections"
        labelClassName="text-pink-100"
      />
      <LoadingTile
        well="bg-gradient-to-br from-green-400/20 to-green-500/10"
        icon={<Coins className={`${iconClassName} text-green-300 mx-auto mb-3`} />}
        label="Earned by creators"
        labelClassName="text-green-100"
      />
      <LoadingTile
        well="bg-gradient-to-br from-blue-400/20 to-blue-500/10"
        icon={<Download className={`${iconClassName} text-blue-300 mx-auto mb-3`} />}
        label="Downloads"
        labelClassName="text-blue-100"
      />
    </div>
  );
}

function LoadingTile({
  well,
  icon,
  label,
  labelClassName,
}: {
  well: string;
  icon: ReactNode;
  label: string;
  labelClassName: string;
}) {
  return (
    <div className={`${well} rounded-2xl px-2 py-5 sm:px-3 sm:py-6 text-center min-w-0`}>
      {icon}
      <div className={`${numberClassName} mb-2 flex items-center justify-center`}>
        <span className="block h-[0.7em] w-16 rounded-full bg-white/25 animate-pulse" />
      </div>
      <p className={`${labelClassName} text-sm`}>{label}</p>
    </div>
  );
}

function PlaceholderTiles() {
  return (
    <div className="grid grid-cols-2 gap-6">
      <div className="bg-gradient-to-br from-yellow-400/20 to-yellow-500/10 rounded-2xl p-6 text-center transform hover:scale-105 transition-transform duration-300">
        <Users className="h-10 w-10 text-yellow-300 mx-auto mb-3" />
        <p className="text-3xl font-bold text-white mb-1">
          <CountUp from={0} to={100} duration={2} className="inline" />+
        </p>
        <p className="text-yellow-100 text-sm">Creators</p>
      </div>
      <div className="bg-gradient-to-br from-pink-400/20 to-pink-500/10 rounded-2xl p-6 text-center transform hover:scale-105 transition-transform duration-300">
        <Heart className="h-10 w-10 text-pink-300 mx-auto mb-3" />
        <p className="text-3xl font-bold text-white mb-1">
          <CountUp from={0} to={10} duration={2} className="inline" />K+
        </p>
        <p className="text-pink-100 text-sm">Connections</p>
      </div>
      <div className="bg-gradient-to-br from-green-400/20 to-green-500/10 rounded-2xl p-6 text-center transform hover:scale-105 transition-transform duration-300">
        <Coins className="h-10 w-10 text-green-300 mx-auto mb-3" />
        <p className="text-3xl font-bold text-white mb-1">
          ₹<CountUp from={0} to={5} duration={2} className="inline" />L+
        </p>
        <p className="text-green-100 text-sm">Earned</p>
      </div>
      <div className="bg-gradient-to-br from-blue-400/20 to-blue-500/10 rounded-2xl p-6 text-center transform hover:scale-105 transition-transform duration-300">
        <Shield className="h-10 w-10 text-blue-300 mx-auto mb-3" />
        <p className="text-3xl font-bold text-white mb-1">
          <CountUp from={0} to={100} duration={2} className="inline" />%
        </p>
        <p className="text-blue-100 text-sm">Secure</p>
      </div>
    </div>
  );
}
