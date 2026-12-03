import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { AlertTriangle } from "lucide-react";
import { getCreditStatus } from "@/lib/credits.functions";
import { fmtMyr, PROVIDER_SHORT } from "@/lib/credits";

/** Warns when the estimated prepaid AI credit for any provider is under the limit.
 * "owner" (admin page) shows the amounts; "student" gets a short, calm note. */
export function CreditBanner({ audience }: { audience: "owner" | "student" }) {
  const load = useServerFn(getCreditStatus);
  const { data } = useQuery({
    queryKey: ["credit-status"],
    queryFn: () => load(),
    refetchInterval: 60_000,
    staleTime: 30_000,
  });
  if (!data || !data.anyLow) return null;
  const low = data.statuses.filter((s) => s.low);

  if (audience === "student") {
    return (
      <div role="status" className="mb-4 flex items-start gap-3 rounded-2xl border-2 border-amber-300 bg-amber-50 p-4 text-base text-amber-950">
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
        <p>The AI helper is running low on credit. Please tell your parent so they can top it up.</p>
      </div>
    );
  }

  return (
    <div role="alert" className="mb-4 flex items-start gap-3 rounded-2xl border-2 border-amber-300 bg-amber-50 p-4 text-base text-amber-950">
      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
      <div className="space-y-1">
        <p className="font-bold">AI credit is running low — top up before it runs out</p>
        <ul className="list-disc pl-5">
          {low.map((s) => (
            <li key={s.provider}>
              {PROVIDER_SHORT[s.provider]}: {s.empty ? "estimated empty" : `about ${fmtMyr(s.remainingMyr)} left`} (limit {fmtMyr(data.settings.warn_below_myr)})
            </li>
          ))}
        </ul>
        <p className="text-sm">After topping up, type the new balance into the "AI credit" box below so the estimate restarts.</p>
      </div>
    </div>
  );
}
