"use client";

import { useState } from "react";
import { ArcElement, Chart as ChartJS, Legend, Tooltip } from "chart.js";
import type { TooltipItem } from "chart.js";
import { Doughnut } from "react-chartjs-2";
import FeatherIcon from "feather-icons-react";
import type { DashboardSummary } from "../types/dashboard";

ChartJS.register(ArcElement, Tooltip, Legend);

type EggBreakdownCardProps = {
    data: DashboardSummary | null;
};

type ScopeMode = "today" | "period";

export default function EggBreakdownCard({ data }: EggBreakdownCardProps) {
    const todayTotal =
        (data?.marketable_eggs_today ?? 0) +
        (data?.sorted_eggs_today ?? 0) +
        (data?.broken_eggs_today ?? 0) +
        (data?.spoiled_eggs_today ?? 0);
    const periodTotal =
        (data?.period?.marketable_eggs ?? 0) +
        (data?.period?.sorted_eggs ?? 0) +
        (data?.period?.broken_eggs ?? 0) +
        (data?.period?.spoiled_eggs ?? 0);

    const [scope, setScope] = useState<ScopeMode>(
        todayTotal === 0 && periodTotal > 0 ? "period" : "today"
    );

    const marketable = scope === "today" ? (data?.marketable_eggs_today ?? 0) : (data?.period?.marketable_eggs ?? 0);
    const sorted = scope === "today" ? (data?.sorted_eggs_today ?? 0) : (data?.period?.sorted_eggs ?? 0);
    const broken = scope === "today" ? (data?.broken_eggs_today ?? 0) : (data?.period?.broken_eggs ?? 0);
    const spoiled = scope === "today" ? (data?.spoiled_eggs_today ?? 0) : (data?.period?.spoiled_eggs ?? 0);

    const total = marketable + sorted + broken + spoiled;

    const categories = [
        { label: "Layak Jual", value: marketable, color: "#34d399", dotClass: "bg-emerald-400" },
        { label: "Sortir", value: sorted, color: "#fbbf24", dotClass: "bg-amber-400" },
        { label: "Pecah / Rusak", value: broken, color: "#fb923c", dotClass: "bg-orange-400" },
        { label: "Busuk", value: spoiled, color: "#f87171", dotClass: "bg-rose-400" },
    ];

    const pct = (val: number) => (total > 0 ? ((val / total) * 100).toFixed(1) : "0.0");

    const chartData = {
        labels: categories.map((c) => c.label),
        datasets: [
            {
                data: categories.map((c) => c.value),
                backgroundColor: categories.map((c) => c.color),
                borderColor: "#ffffff",
                borderWidth: 2,
                hoverOffset: 4,
            },
        ],
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "66%",
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: "#1f2937",
                padding: 10,
                cornerRadius: 8,
                callbacks: {
                    label: (ctx: TooltipItem<"doughnut">) => {
                        const val = Number(ctx.raw ?? 0);
                        return ` ${ctx.label}: ${val.toLocaleString("id-ID")} butir (${pct(val)}%)`;
                    },
                },
            },
        },
    };

    return (
        <div className="rounded-xl border border-gray-200/80 bg-white p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <div>
                    <h2 className="text-sm font-semibold text-gray-900">Proporsi Kualitas Telur</h2>
                    <p className="text-xs text-gray-500">
                        Total {total.toLocaleString("id-ID")} butir ({scope === "today" ? "hari ini" : "periode filter"})
                    </p>
                </div>
                <div className="inline-flex rounded-lg bg-stone-100 p-0.5 text-xs">
                    <button
                        type="button"
                        onClick={() => setScope("today")}
                        className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                            scope === "today" ? "bg-white text-gray-900 shadow-xs" : "text-gray-500 hover:text-gray-700"
                        }`}
                    >
                        Hari Ini
                    </button>
                    <button
                        type="button"
                        onClick={() => setScope("period")}
                        className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                            scope === "period" ? "bg-white text-gray-900 shadow-xs" : "text-gray-500 hover:text-gray-700"
                        }`}
                    >
                        Periode
                    </button>
                </div>
            </div>

            {total === 0 ? (
                <div className="flex items-center justify-center gap-2 rounded-lg border border-dashed border-gray-200 bg-stone-50/50 py-6 text-xs text-gray-500">
                    <FeatherIcon icon="info" size={15} className="text-gray-400" />
                    <span>Belum ada data produksi telur pada rentang waktu ini.</span>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                    <div className="md:col-span-4 h-36 relative">
                        <Doughnut data={chartData} options={chartOptions} />
                    </div>

                    <div className="md:col-span-8 space-y-2.5">
                        {/* Stacked Progress Bar */}
                        <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-gray-100">
                            {categories.map((cat) =>
                                cat.value > 0 ? (
                                    <div
                                        key={cat.label}
                                        style={{
                                            width: `${(cat.value / total) * 100}%`,
                                            backgroundColor: cat.color,
                                        }}
                                        title={`${cat.label}: ${cat.value.toLocaleString("id-ID")} butir (${pct(cat.value)}%)`}
                                    />
                                ) : null
                            )}
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                            {categories.map((cat) => (
                                <div key={cat.label} className="rounded-lg bg-stone-50 px-2.5 py-2">
                                    <div className="flex items-center gap-1.5">
                                        <span className={`h-2 w-2 rounded-full ${cat.dotClass}`} />
                                        <span className="text-[11px] font-medium text-gray-600">{cat.label}</span>
                                    </div>
                                    <p className="mt-1 text-sm font-bold text-gray-900">
                                        {cat.value.toLocaleString("id-ID")}
                                    </p>
                                    <p className="text-[11px] text-gray-500">{pct(cat.value)}%</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
