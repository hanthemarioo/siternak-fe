"use client";

import {
    Chart as ChartJS,
    CategoryScale,
    Filler,
    Legend,
    LinearScale,
    LineElement,
    PointElement,
    Title,
    Tooltip,
} from "chart.js";
import type { TooltipItem } from "chart.js";
import { Line } from "react-chartjs-2";
import FeatherIcon from "feather-icons-react";
import { formatDate } from "@/lib/formatDate";
import type { ChartPoint } from "../types/dashboard";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Title, Tooltip, Legend);

interface FeedChartProps {
    data: ChartPoint[];
}

export default function FeedChart({ data }: FeedChartProps) {
    const values = data.map((item) => Number(item.total_feed ?? item.value ?? 0));
    const hasData = values.some((v) => v > 0);

    const chartData = {
        labels: data.map((item) => (item.date ? formatDate(item.date) : item.label ?? "")),
        datasets: [
            {
                label: "Konsumsi Pakan (kg)",
                data: values,
                borderColor: "#fb923c",
                backgroundColor: "rgba(251, 146, 60, 0.14)",
                fill: true,
                pointBackgroundColor: "#f97316",
                pointBorderColor: "#ffffff",
                pointBorderWidth: 1.5,
                pointHoverBackgroundColor: "#ea580c",
                pointRadius: 3,
                pointHoverRadius: 5,
                borderWidth: 2.5,
                tension: 0.35,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "index" as const, intersect: false },
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: "#1f2937",
                padding: 10,
                cornerRadius: 8,
                callbacks: {
                    label: (ctx: TooltipItem<"line">) =>
                        ` Pakan: ${Number(ctx.raw ?? 0).toLocaleString("id-ID")} kg`,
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
                ticks: { color: "#6b7280", font: { size: 11 } },
            },
        },
    };

    return (
        <div className="rounded-xl border border-gray-200/80 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between mb-3">
                <div>
                    <h3 className="text-sm font-semibold text-gray-900">Tren Konsumsi Pakan</h3>
                    <p className="text-xs text-gray-500">Total pakan harian (kg)</p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-2.5 py-0.5 text-[11px] font-medium text-orange-600">
                    <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
                    Pakan (kg)
                </span>
            </div>

            {!hasData ? (
                <div className="flex h-60 flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-gray-200 bg-stone-50/50 text-xs text-gray-500">
                    <FeatherIcon icon="bar-chart-2" size={20} className="text-gray-400" />
                    <span>Belum ada data konsumsi pakan pada periode ini.</span>
                </div>
            ) : (
                <div className="h-60">
                    <Line data={chartData} options={options} />
                </div>
            )}
        </div>
    );
}
