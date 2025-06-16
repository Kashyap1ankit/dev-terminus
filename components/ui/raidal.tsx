"use client";

import {
  Label,
  PolarGrid,
  PolarRadiusAxis,
  RadialBar,
  RadialBarChart,
} from "recharts";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ChartConfig, ChartContainer } from "@/components/ui/chart";
import { openSans, rubik } from "@/lib/font";

import Link from "next/link";
import { IoReload } from "react-icons/io5";
import { useFinalVerdict } from "@/store/store";
import { useEffect, useState } from "react";

export const description = "A radial chart with a custom shape";

const chartData = [
  { browser: "safari", visitors: 1260, fill: "var(--color-safari)" },
];

const chartConfig = {
  visitors: {
    label: "Chances",
  },
  safari: {
    label: "Safari",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

export function ChartRadialShape() {
  const { finalVerdict } = useFinalVerdict();

  const [percentage, setPercentage] = useState<null | number>(null);

  useEffect(() => {
    if (!finalVerdict) {
      return window.location.replace("/");
    }
    setPercentage(
      // @ts-expect-error no defined error
      Number(finalVerdict.estimated_automation_percentage.slice(0, 2) / 100) *
        360
    );
  }, [finalVerdict]);

  return finalVerdict ? (
    <Card
      className={`${rubik.className} flex flex-col bg-primary-bg border-none text-white font-semibold `}
    >
      <CardHeader className="items-center pb-0">
        <CardTitle>Ai Replaceability Chances</CardTitle>
        <CardDescription>See how talented you are</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <RadialBarChart
            data={chartData}
            endAngle={percentage ? percentage : 186}
            innerRadius={80}
            outerRadius={140}
          >
            <PolarGrid
              gridType="circle"
              radialLines={false}
              stroke="none"
              className="first:fill-muted last:fill-background"
              polarRadius={[86, 74]}
            />

            <RadialBar dataKey="visitors" background />
            <PolarRadiusAxis tick={false} tickLine={false} axisLine={false}>
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className="fill-foreground text-4xl font-bold"
                        >
                          {finalVerdict.estimated_automation_percentage.toLocaleString()}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 24}
                          className="fill-muted-foreground"
                        >
                          Chances
                        </tspan>
                      </text>
                    );
                  }
                }}
              />
            </PolarRadiusAxis>
          </RadialBarChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col gap-2 text-sm">
        <div className="flex items-center gap-2 leading-wider font-medium text-sm md:text-lg  w-11/12 md:max-w-3/4 text-center">
          {finalVerdict.final_verdict.summary_comment}
        </div>

        <div>
          <Link
            href={"/"}
            className={`${openSans.className} text-gray-400 flex gap-2 items-center mt-6`}
          >
            <IoReload />
            <p>Retry</p>
          </Link>
        </div>
      </CardFooter>
    </Card>
  ) : null;
}
