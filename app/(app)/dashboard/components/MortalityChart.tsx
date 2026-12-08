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

interface MortalityChartProps {
    data: ChartPoint[];
}

type MetricFilter = "both" | "mortality" | "culling";

export default function MortalityChart({ data }: MortalityChartProps) {
    const [metric, setMetric] = useState<MetricFilter>("both");

    const mortalityValues = data.map((item) => Number(item.total_mortality ?? item.value ?? 0));
    const cullingValues = data.map((item) => Number(item.total_culling ?? 0));
    const hasData = mortalityValues.some((v) => v > 0) || cullingValues.some((v) => v > 0);

    const datasets = [
        ...(metric !== "culling"
            ? [
                  {
                      label: "Mati",
                      data: mortalityValues,
                      backgroundColor: "#fca5a5",
                      hoverBackgroundColor: "#f87171",
                      borderRadius: 5,
                      maxBarThickness: 28,
                  },
              ]
            : []),
        ...(metric !== "mortality"
            ? [
                  {
                      label: "Afkir",
                      data: cullingValues,
                      backgroundColor: "#fcd34d",
                      hoverBackgroundColor: "#fbbf24",
                      borderRadius: 5,
                      maxBarThickness: 28,
                  },
              ]
            : []),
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
                position: "bottom" as const,
                labels: { boxWidth: 10, usePointStyle: true, font: { size: 11 }, color: "#4b5563" },
            },
            tooltip: {
                backgroundColor: "#1f2937",
                padding: 10,
                cornerRadius: 8,
                callbacks: {
                    label: (ctx: TooltipItem<"bar">) =>
                        ` ${ctx.dataset.label}: ${Number(ctx.raw ?? 0).toLocaleString("id-ID")} ekor`,
                },
            },
        },
        scales: {
            x: {
                grid: { display: false },
                ticks: { color: "#6b7280", font: { size: 11 }, maxRotation: 0, autoSkipPadding: 12 },
            },
            y: {
                beginAtZero: true,
                grid: { color: "#f3f4f6" },
                border: { display: false },
                ticks: { color: "#6b7280", font: { size: 11 }, precision: 0 },
            },
        },
    };

    return (
        <div className="rounded-xl border border-gray-200/80 bg-white p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div>
                    <h3 className="text-sm font-semibold text-gray-900">Mortalitas & Afkir</h3>
                    <p className="text-xs text-gray-500">Jumlah ayam mati dan afkir per hari</p>
                </div>
                <div className="inline-flex rounded-lg bg-stone-100 p-0.5 text-[11px]">
                    {(
                        [
                            { key: "both", label: "Semua" },
                            { key: "mortality", label: "Mati" },
                            { key: "culling", label: "Afkir" },
                        ] as const
                    ).map((opt) => (
                        <button
                            key={opt.key}
                            type="button"
                            onClick={() => setMetric(opt.key)}
                            className={`rounded-md px-2 py-1 font-medium transition-colors ${
                                metric === opt.key
                                    ? "bg-white text-gray-900 shadow-xs"
                                    : "text-gray-500 hover:text-gray-700"
                            }`}
                        >
                            {opt.label}
                        </button>
                    ))}
                </div>
            </div>

            {!hasData ? (
                <div className="flex h-60 flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-gray-200 bg-stone-50/50 text-xs text-gray-500">
                    <FeatherIcon icon="shield" size={20} className="text-gray-400" />
                    <span>Tidak ada catatan mortalitas atau afkir pada periode ini.</span>
                </div>
            ) : (
                <div className="h-60">
                    <Bar data={chartData} options={options} />
                </div>
            )}
        </div>
    );
}
