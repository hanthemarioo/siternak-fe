"use client";

import { useState } from "react";
import {
    BarElement,
    CategoryScale,
    Chart as ChartJS,
    Legend,
    LinearScale,
    Title,
    Tooltip,
} from "chart.js";
import type { TooltipItem } from "chart.js";
import { Bar } from "react-chartjs-2";
import FeatherIcon from "feather-icons-react";
import { formatDate } from "@/lib/formatDate";
import type { ChartPoint } from "../types/dashboard";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

type EggChartProps = {
    data: ChartPoint[];
};

type EggViewMode = "total" | "breakdown";

function eggValue(item: ChartPoint) {
    return Number(item.total_egg ?? item.total_eggs ?? item.egg_total ?? item.value ?? 0);
}

export default function EggChart({ data }: EggChartProps) {
    const [mode, setMode] = useState<EggViewMode>("total");

    const totals = data.map(eggValue);
    const hasData = totals.some((v) => v > 0);

    const datasets =
        mode === "total"
            ? [
                  {
                      label: "Total Telur",
                      data: totals,
                      backgroundColor: "#fdba74",
                      hoverBackgroundColor: "#fb923c",
                      borderRadius: 5,
                      maxBarThickness: 32,
                  },
              ]
            : [
                  {
                      label: "Layak Jual",
                      data: data.map((d) => Number(d.marketable_eggs ?? 0)),
                      backgroundColor: "#6ee7b7",
                      borderRadius: 3,
                  },
                  {
                      label: "Sortir",
                      data: data.map((d) => Number(d.sorted_eggs ?? 0)),
                      backgroundColor: "#fcd34d",
                      borderRadius: 3,
                  },
                  {
                      label: "Pecah",
                      data: data.map((d) => Number(d.broken_eggs ?? 0)),
                      backgroundColor: "#fdba74",
                      borderRadius: 3,
                  },
                  {
                      label: "Busuk",
                      data: data.map((d) => Number(d.spoiled_eggs ?? 0)),
                      backgroundColor: "#fca5a5",
                      borderRadius: 3,
                  },
              ];

    const chartData = {
        labels: data.map((item) => (item.date ? formatDate(item.date) : item.label ?? "")),
        datasets,
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "index" as const, intersect: false },
        plugins: {
            legend: {
                display: mode === "breakdown",
                position: "bottom" as const,
                labels: { boxWidth: 10, usePointStyle: true, font: { size: 11 }, color: "#4b5563" },
            },
            tooltip: {
                backgroundColor: "#1f2937",
                padding: 10,
                cornerRadius: 8,
                callbacks: {
                    label: (ctx: TooltipItem<"bar">) =>
                        ` ${ctx.dataset.label}: ${Number(ctx.raw ?? 0).toLocaleString("id-ID")} butir`,
                },
            },
        },
        scales: {
            x: {
                stacked: mode === "breakdown",
                grid: { display: false },
                ticks: { color: "#6b7280", font: { size: 11 }, maxRotation: 0, autoSkipPadding: 12 },
            },
            y: {
                stacked: mode === "breakdown",
                beginAtZero: true,
                grid: { color: "#f3f4f6" },
                border: { display: false },
                ticks: { color: "#6b7280", font: { size: 11 } },
            },
        },
    };

    return (
        <div className="rounded-xl border border-gray-200/80 bg-white p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div>
                    <h3 className="text-sm font-semibold text-gray-900">Tren Produksi Telur</h3>
                    <p className="text-xs text-gray-500">Jumlah produksi telur harian (butir)</p>
                </div>
                <div className="inline-flex rounded-lg bg-stone-100 p-0.5 text-[11px]">
                    <button
                        type="button"
                        onClick={() => setMode("total")}
                        className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                            mode === "total"
                                ? "bg-white text-gray-900 shadow-xs"
                                : "text-gray-500 hover:text-gray-700"
                        }`}
                    >
                        Total
                    </button>
                    <button
                        type="button"
                        onClick={() => setMode("breakdown")}
                        className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                            mode === "breakdown"
                                ? "bg-white text-gray-900 shadow-xs"
                                : "text-gray-500 hover:text-gray-700"
                        }`}
                    >
                        Per Kategori
                    </button>
                </div>
            </div>

            {!hasData ? (
                <div className="flex h-60 flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-gray-200 bg-stone-50/50 text-xs text-gray-500">
                    <FeatherIcon icon="sun" size={20} className="text-gray-400" />
                    <span>Belum ada data produksi telur pada periode ini.</span>
                </div>
            ) : (
                <div className="h-60">
                    <Bar data={chartData} options={options} />
                </div>
            )}
        </div>
    );
}
