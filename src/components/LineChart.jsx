import { ResponsiveLine } from "@nivo/line";
import { useTheme } from "@mui/material";
import { tokens } from "../theme";

const data = [
  {
    id: "machine en retard",
    // color: "hsl(33, 70%, 50%)",
    color: tokens("dark").greenAccent[500],
    data: [
      {
        x: "1 July",
        y: 0,
      },
      {
        x: "2 July",
        y: 1,
      },
      {
        x: "3 July",
        y: 0,
      },
      {
        x: "4 July",
        y: 0,
      },
      {
        x: "7 July",
        y: 1,
      },
      {
        x: "8 July",
        y: 1,
      },
      {
        x: "9 July",
        y: 1,
      },
      {
        x: "10 July",
        y: 0,
      },
      {
        x: "11 July",
        y: 0,
      },
      {
        x: "14 July",
        y: 0,
      },
      {
        x: "15 July",
        y: 0,
      },
      {
        x: "16 July",
        y: 0,
      },
    ],
  },
  {
    id: "echec",
    // color: "hsl(36, 70%, 50%)",
    color: tokens("dark").blueAccent[300],
    data: [
      {
        x: "1 July",
        y: 0,
      },
      {
        x: "2 July",
        y:0,
      },
      {
        x: "3 July",
        y: 0,
      },
      {
        x: "4 July",
        y: 0,
      },
      {
        x: "7 July",
        y: 1,
      },
      {
        x: "8 July",
        y: 1,
      },
      {
        x: "9 July",
        y: 0,
      },
      {
        x: "10 July",
        y: 0,
      },
      {
        x: "11 July",
        y: 1,
      },
      {
        x: "14 July",
        y: 0,
      },
      {
        x: "15 July",
        y: 0,
      },
      {
        x: "16 July",
        y: 0,
      },
    ],
  },
  {
    id: "migré avec succes",
    // color: "hsl(7, 70%, 50%)",
    color: tokens("dark").redAccent[200],
    data: [
      {
        x: "1 July",
        y: 2,
      },
      {
        x: "2 July",
        y: 1,
      },
      {
        x: "3 July",
        y: 2,
      },
      {
        x: "4 July",
        y: 4,
      },
      {
        x: "7 July",
        y: 0,
      },
      {
        x: "8 July",
        y: 0,
      },
      {
        x: "9 July",
        y: 0,
      },
      {
        x: "10 July",
        y: 0,
      },
      {
        x: "11 July",
        y: 1,
      },
      {
        x: "14 July",
        y: 1,
      },
      {
        x: "15 July",
        y: 1,
      },
      {
        x: "16 July",
        y: 0,
      },
    ],
  },
];

const LineChart = ({ isCustomLineColors = false, isDashboard = false }) => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  return (
    <ResponsiveLine
      data={data}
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
        tooltip: {
          container: {
            color: colors.primary[500],
          },
        },
      }}
      colors={isDashboard ? { datum: "color" } : { scheme: "nivo" }}
      margin={{ top: 50, right: 110, bottom: 50, left: 60 }}
      xScale={{ type: "point" }}
      yScale={{
        type: "linear",
        min: "auto",
        max: "auto",
        stacked: true,
        reverse: false,
      }}
      yFormat=" >-.2f"
      curve="catmullRom"
      axisTop={null}
      axisRight={null}
      axisBottom={{
        orient: "bottom",
        tickSize: 0,
        tickPadding: 5,
        tickRotation: 0,
        legend: isDashboard ? undefined : "transportation", // added
        legendOffset: 36,
        legendPosition: "middle",
      }}
    axisLeft={{
  orient: "left",
  tickValues: [0, 1, 2, 3, 4],
  tickSize: 3,
  tickPadding: 5,
  tickRotation: 0,
  legend: isDashboard ? undefined : "count",
  legendOffset: -40,
  legendPosition: "middle",
}}
      enableGridX={false}
      enableGridY={false}
      pointSize={8}
      pointColor={{ theme: "background" }}
      pointBorderWidth={2}
      pointBorderColor={{ from: "serieColor" }}
      pointLabelYOffset={-12}
      useMesh={true}
      legends={[
        {
          anchor: "bottom-right",
          direction: "column",
          justify: false,
          translateX: 100,
          translateY: 0,
          itemsSpacing: 0,
          itemDirection: "left-to-right",
          itemWidth: 80,
          itemHeight: 20,
          itemOpacity: 0.75,
          symbolSize: 12,
          symbolShape: "circle",
          symbolBorderColor: "rgba(0, 0, 0, .5)",
          effects: [
            {
              on: "hover",
              style: {
                itemBackground: "rgba(0, 0, 0, .03)",
                itemOpacity: 1,
              },
            },
          ],
        },
      ]}
    />
  );
};

export default LineChart;