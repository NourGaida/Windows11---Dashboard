import { useTheme } from "@mui/material";
import { ResponsiveBar } from "@nivo/bar";
import { tokens } from "../theme";

const rosenbergerData = [
  {
    site: "Rosenberger Tunisia",
    successfulLogins: 300,     // smaller numbers
    errorsReported: 15,
    ticketsClosed: 250,
    pendingTickets: 10,
    systemDowntime: 1,         // hours
    userTrainingCompleted: 200,
  },
  {
    site: "Rosenberger Germany",
    successfulLogins: 1150,
    errorsReported: 45,
    ticketsClosed: 980,
    pendingTickets: 15,
    systemDowntime: 1.5,
    userTrainingCompleted: 850,
  },
  {
    site: "Rosenberger USA",
    successfulLogins: 900,
    errorsReported: 60,
    ticketsClosed: 750,
    pendingTickets: 25,
    systemDowntime: 3,
    userTrainingCompleted: 600,
  },
  {
    site: "Rosenberger China",
    successfulLogins: 1300,
    errorsReported: 50,
    ticketsClosed: 1100,
    pendingTickets: 30,
    systemDowntime: 2.5,
    userTrainingCompleted: 900,
  },
  {
    site: "Rosenberger Austria",
    successfulLogins: 980,
    errorsReported: 40,
    ticketsClosed: 860,
    pendingTickets: 10,
    systemDowntime: 1,
    userTrainingCompleted: 720,
  },
];

const BarChart = ({ isDashboard = false }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  return (
    <ResponsiveBar
      data={rosenbergerData}
      theme={{
        axis: {
          domain: {
            line: {
              stroke: colors.grey[100],
            },
          },
          legend: {
            text: {
              fill: colors.grey[100],
            },
          },
          ticks: {
            line: {
              stroke: colors.grey[100],
              strokeWidth: 1,
            },
            text: {
              fill: colors.grey[100],
            },
          },
        },
        legends: {
          text: {
            fill: colors.grey[100],
          },
        },
      }}
      keys={[
        "successfulLogins",
        "errorsReported",
        "ticketsClosed",
        "pendingTickets",
        "systemDowntime",
        "userTrainingCompleted",
      ]}
      indexBy="site"
      margin={{ top: 50, right: 130, bottom: 50, left: 80 }}
      padding={0.3}
      valueScale={{ type: "linear" }}
      indexScale={{ type: "band", round: true }}
      colors={{ scheme: "set2" }}
      defs={[
        {
          id: "dots",
          type: "patternDots",
          background: "inherit",
          color: "#38bcb2",
          size: 4,
          padding: 1,
          stagger: true,
        },
        {
          id: "lines",
          type: "patternLines",
          background: "inherit",
          color: "#eed312",
          rotation: -45,
          lineWidth: 6,
          spacing: 10,
        },
      ]}
      borderColor={{
        from: "color",
        modifiers: [["darker", 1.6]],
      }}
      axisTop={null}
      axisRight={null}
      axisBottom={{
        tickSize: 5,
        tickPadding: 5,
        tickRotation: 0,
        legend: isDashboard ? undefined : "Rosenberger Site",
        legendPosition: "middle",
        legendOffset: 32,
      }}
      axisLeft={{
        tickSize: 5,
        tickPadding: 5,
        tickRotation: 0,
        legend: isDashboard ? undefined : "Counts / Hours",
        legendPosition: "middle",
        legendOffset: -50,
      }}
      enableLabel={false}
      labelSkipWidth={12}
      labelSkipHeight={12}
      labelTextColor={{
        from: "color",
        modifiers: [["darker", 1.6]],
      }}
      legends={[
        {
          dataFrom: "keys",
          anchor: "bottom-right",
          direction: "column",
          justify: false,
          translateX: 130,
          translateY: 0,
          itemsSpacing: 2,
          itemWidth: 160,
          itemHeight: 20,
          itemDirection: "left-to-right",
          itemOpacity: 0.85,
          symbolSize: 20,
          effects: [
            {
              on: "hover",
              style: {
                itemOpacity: 1,
              },
            },
          ],
        },
      ]}
      role="application"
      barAriaLabel={(e) =>
        `${e.id}: ${e.formattedValue} at site: ${e.indexValue}`
      }
    />
  );
};

export default BarChart;
