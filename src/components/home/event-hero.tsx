import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/button";
import { SpeakerLineup } from "@/components/debates/speakers";
import { WatchButtons, hasWatchLinks } from "@/components/debates/watch-buttons";
import { formatDate, formatTime } from "@/lib/format";
import { eventPhase, pastEventCtaLabel, type DebateDetail } from "@/lib/types";

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 py-3">
      <dt className="text-kicker font-medium uppercase text-muted">{label}</dt>
      <dd className="text-[1rem] text-ink">{value}</dd>
    </div>
  );
}

/**
 * The homepage's single, always-present prominent event slot: the live or
 * soonest upcoming event if there is one, otherwise the most recently completed
 * one. Same hero-level treatment either way — the only differences are the
 * kicker label, the meta row (date/time/location vs. just a publish date),
 * and the actions (watch live / take part vs. watch the recording).
 *
 * `poll` is this event's «سؤال ندوات» card, placed directly below the primary
 * CTA so mobile visitors see the title, description, and action above the fold.
 */
export function EventHero({ debate, poll }: { debate: DebateDetail; poll?: ReactNode }) {
  const href = `/events/${debate.slug}`;
  const phase = eventPhase(debate);
  const upcoming = phase !== "past";
  const watching = hasWatchLinks(debate);

  return (
    <section aria-labelledby="event-hero-title" className="container-page pt-4 pb-4 md:pt-10">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <p className="text-[0.925rem] leading-[1.6] font-medium uppercase tracking-wide text-clay md:text-[0.975rem]">
          {phase === "live" ? "مباشر الآن" : upcoming ? "الندوة القادمة" : "آخر ندوة"}
        </p>
        {!upcoming && debate.starts_at ? (
          <>
            <span aria-hidden="true" className="h-3.5 w-px bg-line-strong" />
            <p className="text-meta text-muted">
              نُشرت{" "}
              <time dateTime={debate.starts_at}>
                {formatDate(debate.starts_at, debate.timezone)}
              </time>
            </p>
          </>
        ) : null}
      </div>

      <div className="mt-3 grid gap-x-12 gap-y-10 md:mt-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col">
          <h1
            id="event-hero-title"
            className="text-2xl leading-[1.35] font-semibold text-ink [text-wrap:balance] sm:text-3xl sm:leading-[1.3] md:text-display md:leading-[1.26]"
          >
            {debate.title_ar}
          </h1>

          {debate.summary_ar ? (
            <p className="mt-3.5 max-w-[40rem] text-body leading-8 text-muted md:mt-5 md:text-body-lg md:leading-9">
              {debate.summary_ar}
            </p>
          ) : null}

          {upcoming ? (
            <>
              <div className="mt-5 flex flex-wrap gap-3 md:mt-7">
                <WatchButtons debate={debate} />
                {debate.registration_open ? (
                  <ButtonLink
                    href={`${href}#participate`}
                    variant={watching ? "outline" : "primary"}
                    className="w-full md:w-auto"
                  >
                    المشاركة في الحوار
                  </ButtonLink>
                ) : null}
                {!watching && !debate.registration_open ? (
                  <ButtonLink href={href} className="w-full md:w-auto">
                    تفاصيل الندوة
                  </ButtonLink>
                ) : null}
              </div>
              <p className="mt-3 text-[0.9rem] leading-7 text-muted md:mt-4">
                المشاهدة مفتوحة للجميع ولا تحتاج إلى تسجيل.
              </p>
            </>
          ) : (
            <div className="mt-5 flex flex-wrap gap-3 md:mt-7">
              <ButtonLink href={href} className="w-full md:w-auto">
                {pastEventCtaLabel(debate)}
              </ButtonLink>
            </div>
          )}

          {poll ? <div className="mt-6 max-w-[40rem] md:mt-7">{poll}</div> : null}

          {upcoming && (debate.starts_at || debate.location_ar) ? (
            <dl className="mt-7 max-w-md divide-y divide-line border-y border-line md:mt-8">
              {debate.starts_at ? (
                <>
                  <MetaRow
                    label="التاريخ"
                    value={formatDate(debate.starts_at, debate.timezone)}
                  />
                  <MetaRow
                    label="الوقت"
                    value={`${formatTime(debate.starts_at, debate.timezone)} بتوقيت دمشق`}
                  />
                </>
              ) : null}
              {debate.location_ar ? (
                <MetaRow label="المكان" value={debate.location_ar} />
              ) : null}
            </dl>
          ) : null}
        </div>

        <div className="max-w-xl xl:max-w-none xl:ps-8 xl:border-s xl:border-line">
          <SpeakerLineup
            participants={debate.participants}
            moderator={debate.moderator}
          />
        </div>
      </div>
    </section>
  );
}
