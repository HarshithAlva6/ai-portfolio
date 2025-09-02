import React from "react";
import { useQuery } from "@apollo/client/react";
import CalendarHeatmap from "react-calendar-heatmap";
import "react-calendar-heatmap/dist/styles.css";
import { format, parseISO } from "date-fns";
import { gql } from "@apollo/client";

const GITHUB_CONTRIBUTIONS_QUERY = gql`
  query($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) {
      contributionsCollection(from: $from, to: $to) {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
            }
          }
        }
      }
    }
  }
`;

const GitHubCalendar = ({ username, year }) => {
  const from = `${year}-01-01T00:00:00Z`;
  const to = `${year}-12-31T23:59:59Z`;
  const { data, loading, error } = useQuery(GITHUB_CONTRIBUTIONS_QUERY, {
    variables: { login: username, from, to },
    context: { uri: "/api/github-calendar" },
  });

  if (loading) return <div className="text-white/80">Loading GitHub data...</div>;
  if (error) return <div className="text-red-400">Error: {error.message}</div>;

  const weeks = data?.user?.contributionsCollection?.contributionCalendar?.weeks || [];
  const values = weeks.flatMap(week =>
    week.contributionDays.map(day => ({
      date: day.date,
      count: day.contributionCount,
    }))
  );


  // Calculate active days and streak
  const activeDays = values.filter(v => v.count > 0).length;
  // Calculate current streak
  let streak = 0, maxStreak = 0, prevDate = null;
  for (let i = 0; i < values.length; i++) {
    const { date, count } = values[i];
    if (count > 0) {
      if (prevDate) {
        const diff = (parseISO(date) - parseISO(prevDate)) / (1000 * 60 * 60 * 24);
        streak = diff === 1 ? streak + 1 : 1;
      } else {
        streak = 1;
      }
      maxStreak = Math.max(maxStreak, streak);
      prevDate = date;
    } else {
      streak = 0;
      prevDate = null;
    }
  }
  // For display, show current streak (ending today) if today is active, else max streak
  const todayStr = format(new Date(), "yyyy-MM-dd");
  const todayActive = values.find(v => v.date === todayStr && v.count > 0);
  const displayStreak = todayActive ? streak : maxStreak;

  const allDates = values.map(v => v.date);
  const startDate = allDates.length ? allDates[0] : `${year}-01-01`;
  // Show until today if year is current, else until end of year
  const today = new Date();
  const isCurrentYear = today.getFullYear() === Number(year);
  const endDate = isCurrentYear ? format(today, "yyyy-MM-dd") : `${year}-12-31`;

  return (
    <div className="bg-white/10 rounded-xl p-8 border border-white/20 shadow flex flex-col items-center max-w-3xl mx-auto w-full transition-all duration-500">
      <h3 className="text-xl font-bold text-white mb-4">GitHub Contribution Calendar</h3>
      <div className="text-white/80 text-sm mb-4 flex gap-8">
        <span>Active Days: <span className="font-semibold text-blue-300">{activeDays}</span></span>
        <span>Streak: <span className="font-semibold text-green-300">{displayStreak}</span></span>
      </div>
      <div className="w-full flex justify-center items-center px-2">
        <CalendarHeatmap
          startDate={startDate}
          endDate={endDate}
          values={values}
          classForValue={value => {
            if (!value || value.count === 0) return "color-empty";
            if (value.count < 2) return "color-scale-1";
            if (value.count < 4) return "color-scale-2";
            if (value.count < 8) return "color-scale-3";
            return "color-scale-4";
          }}
          tooltipDataAttrs={value => {
            if (!value || !value.date) return null;
            return {
              "data-tip": `${value.date}: ${value.count || 0} contributions`,
            };
          }}
          showWeekdayLabels={true}
        />
      </div>
      <style jsx global>{`
        .color-empty { fill: #22223b; }
        .color-scale-1 { fill: #4ea8de; }
        .color-scale-2 { fill: #48bfe3; }
        .color-scale-3 { fill: #56cfe1; }
        .color-scale-4 { fill: #64dfdf; }
      `}</style>
    </div>
  );
};

export default GitHubCalendar;
