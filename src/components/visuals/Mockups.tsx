import type { Dictionary } from "@/i18n/dictionaries/es";
import { cn } from "@/lib/utils";
import { ArkhaSymbol } from "@/components/ui/Logo";

// Pantallas de demostración dibujadas en HTML. Todos los datos son ficticios
// (el documento de rediseño prohíbe mostrar transferencias reales). Se
// reemplazan por capturas reales de los prototipos cuando estén aprobadas.

type Mock = Dictionary["mock"];

function Phone({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "mx-auto flex h-[26rem] w-full max-w-[16.5rem] flex-col overflow-hidden rounded-[2rem] border-[6px] border-ink bg-surface p-4 text-ink",
        className,
      )}
    >
      <div className="mb-4 flex items-center justify-between text-accent">
        <ArkhaSymbol className="h-5 w-auto" />
        <span className="size-1.5 rounded-full bg-accent" />
      </div>
      {children}
    </div>
  );
}

export function PayHomeScreen({ copy }: { copy: Mock["pay"] }) {
  return (
    <Phone>
      <p className="text-[0.75rem] text-ink-muted">{copy.balance}</p>
      <p className="mb-4 text-[1.75rem] leading-none tracking-tight">{copy.balanceValue}</p>
      <div className="mb-5 grid grid-cols-2 gap-2 text-center text-[0.8125rem]">
        <span className="rounded-full bg-accent py-2 text-white">{copy.send}</span>
        <span className="rounded-full bg-canvas py-2 text-accent">{copy.receive}</span>
      </div>
      <p className="mb-2 text-[0.75rem] uppercase tracking-wider text-ink-muted">{copy.recent}</p>
      <ul className="divide-y divide-line text-[0.8125rem]">
        {copy.rows.map((row) => (
          <li key={row.name} className="flex justify-between py-2.5">
            <span>{row.name}</span>
            <span className="tabular-nums">{row.amount}</span>
          </li>
        ))}
      </ul>
    </Phone>
  );
}

export function PayQuoteScreen({ copy }: { copy: Mock["pay"] }) {
  return (
    <Phone>
      <p className="mb-3 text-[0.9375rem]">{copy.quoteTitle}</p>
      <ul className="divide-y divide-line rounded-card bg-canvas px-3 text-[0.8125rem]">
        {copy.quoteRows.map((row) => (
          <li key={row.label} className="flex justify-between py-2.5">
            <span className="text-ink-muted">{row.label}</span>
            <span className="tabular-nums">{row.value}</span>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-[0.75rem] text-ink-muted">{copy.quoteTotal}</p>
      <p className="text-[1.5rem] leading-none tracking-tight text-accent">{copy.quoteTotalValue}</p>
      <p className="mt-auto rounded-card bg-accent/10 p-3 text-[0.75rem] text-accent">{copy.assistant}</p>
    </Phone>
  );
}

export function PayReviewScreen({ copy }: { copy: Mock["pay"] }) {
  return (
    <Phone>
      <p className="mb-3 text-[0.9375rem]">{copy.reviewTitle}</p>
      <ul className="divide-y divide-line text-[0.8125rem]">
        {copy.reviewRows.map((row) => (
          <li key={row.label} className="flex justify-between py-3">
            <span className="text-ink-muted">{row.label}</span>
            <span>{row.value}</span>
          </li>
        ))}
      </ul>
      <div className="mt-auto rounded-full bg-accent py-3 text-center text-[0.875rem] text-white">
        {copy.confirm}
      </div>
    </Phone>
  );
}

export function BusinessDashboard({ copy }: { copy: Mock["business"] }) {
  return (
    <div className="w-full overflow-hidden rounded-card border border-line bg-surface text-ink">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3 text-accent">
        <ArkhaSymbol className="h-4 w-auto" />
        <span className="text-[0.8125rem]">Business</span>
      </div>
      <div className="grid gap-4 p-4 sm:grid-cols-5">
        <div className="sm:col-span-3">
          <div className="mb-4 grid grid-cols-2 gap-3">
            <div className="rounded-card bg-canvas p-3">
              <p className="text-[0.75rem] text-ink-muted">{copy.balance}</p>
              <p className="text-[1.375rem] leading-tight tracking-tight">{copy.balanceValue}</p>
            </div>
            <div className="rounded-card bg-canvas p-3">
              <p className="text-[0.75rem] text-ink-muted">{copy.pending}</p>
              <p className="text-[1.375rem] leading-tight tracking-tight">{copy.pendingValue}</p>
            </div>
          </div>
          <p className="mb-2 text-[0.75rem] uppercase tracking-wider text-ink-muted">{copy.activity}</p>
          <ul className="divide-y divide-line text-[0.8125rem]">
            {copy.activityRows.map((row) => (
              <li key={row.name} className="flex items-center justify-between gap-3 py-2.5">
                <span>
                  {row.name}
                  <span className="block text-[0.75rem] text-ink-muted">{row.status}</span>
                </span>
                <span className="tabular-nums">{row.amount}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col rounded-card bg-accent p-4 text-white sm:col-span-2">
          <p className="mb-2 text-[0.75rem] uppercase tracking-wider text-on-dark-soft">{copy.agentTitle}</p>
          <p className="text-[0.875rem] leading-snug">{copy.agentMessage}</p>
          <span className="mt-4 rounded-full bg-white py-2 text-center text-[0.8125rem] text-accent sm:mt-auto">
            {copy.approve}
          </span>
        </div>
      </div>
    </div>
  );
}
