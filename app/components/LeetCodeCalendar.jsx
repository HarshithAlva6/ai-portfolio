import React from "react";
import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";
import CalendarHeatmap from "react-calendar-heatmap";
import "react-calendar-heatmap/dist/styles.css";
import { format, fromUnixTime } from "date-fns";

const USER_PROFILE_CALENDAR = gql`
  query userProfileCalendar($username: String!, $year: Int) {
    matchedUser(username: $username) {
      userCalendar(year: $year) {
        submissionCalendar
        totalActiveDays
        streak
      }
    }
  }
`;

const LeetCodeCalendar = ({ username, year }) => {
  const { data, loading, error } = useQuery(USER_PROFILE_CALENDAR, {
    variables: { username, year },
  });

  if (loading) return <div className="text-white/80">Loading LeetCode data...</div>;
  if (error) return <div className="text-red-400">Error: {error.message}</div>;

  const calendar = data?.matchedUser?.userCalendar?.submissionCalendar
    ? JSON.parse(data.matchedUser.userCalendar.submissionCalendar)
    : {};
  const totalActiveDays = data?.matchedUser?.userCalendar?.totalActiveDays;
  const streak = data?.matchedUser?.userCalendar?.streak;

  // Convert calendar object to array of { date, count }
  const values = Object.entries(calendar).map(([timestamp, count]) => ({
    date: format(fromUnixTime(Number(timestamp)), "yyyy-MM-dd"),
    count: Number(count),
  }));
  // Find min/max date for the year
  const allDates = values.map(v => v.date);
  const startDate = allDates.length ? allDates[0] : `${year}-01-01`;
  const endDate = allDates.length ? allDates[allDates.length - 1] : `${year}-12-31`;

  return (
    <div className="bg-white/10 rounded-xl p-8 border border-white/20 shadow flex flex-col items-center max-w-3xl mx-auto w-full transition-all duration-500">
      <h3 className="text-xl font-bold text-white mb-4">LeetCode Submission Calendar</h3>
      <div className="text-white/80 text-sm mb-4 flex gap-8">
        <span>Active Days: <span className="font-semibold text-blue-300">{totalActiveDays}</span></span>
        <span>Streak: <span className="font-semibold text-green-300">{streak}</span></span>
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
              "data-tip": `${value.date}: ${value.count || 0} submissions`,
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

export default LeetCodeCalendar;
