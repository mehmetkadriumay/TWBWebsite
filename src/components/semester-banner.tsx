import type { Locale } from "@/lib/i18n";
import type { AcademicCalendar } from "@/lib/types";

function formatDate(value: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}

export function SemesterBanner({
  calendar,
  locale,
}: {
  calendar: AcademicCalendar;
  locale: Locale;
}) {
  const semesters = [
    {
      label: locale === "tr" ? "1. Dönem" : "Semester 1",
      start: calendar.semester1Start,
      end: calendar.semester1End,
    },
    {
      label: locale === "tr" ? "2. Dönem" : "Semester 2",
      start: calendar.semester2Start,
      end: calendar.semester2End,
    },
  ];

  return (
    <aside
      aria-label={locale === "tr" ? "Dönem tarihleri" : "Semester dates"}
      className="semester-banner"
    >
      <div className="container semester-banner-inner">
        {semesters.map((semester) => (
          <div className="semester-banner-item" key={semester.label}>
            <strong>{semester.label}</strong>
            <span>
              <time dateTime={semester.start}>
                {formatDate(semester.start, locale)}
              </time>
              <span aria-hidden="true">—</span>
              <time dateTime={semester.end}>
                {formatDate(semester.end, locale)}
              </time>
            </span>
          </div>
        ))}
      </div>
    </aside>
  );
}
