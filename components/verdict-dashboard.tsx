"use client";

import { mockData } from "@/lib/constant";
import { rubik } from "@/lib/font";
import { ChartRadialShape } from "./ui/raidal";

export default function VerdictDashboard() {
  return (
    <div className={`${rubik.className} text-white`}>
      <ChartRadialShape />
    </div>
  );
}
