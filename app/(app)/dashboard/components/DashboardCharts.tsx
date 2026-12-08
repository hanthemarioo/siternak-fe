"use client";

import { useState } from "react";
import type { ChartPoint } from "../types/dashboard";
import FeedChart from "./FeedChart";
import MortalityChart from "./MortalityChart";
import EggChart from "./EggChart";

type DashboardChartsProps = {
    farmType: string;
    feedChart: ChartPoint[];
    mortalityChart: ChartPoint[];
    eggChart: ChartPoint[];
};

type ChartTab = "all" | "feed" | "mortality" | "egg";

export default function DashboardCharts({
    farmType,
    feedChart,
    mortalityChart,
    eggChart,
}: DashboardChartsProps) {
    const isLayer = farmType === "layer";
    const [activeTab, setActiveTab] = useState<ChartTab>("all");

    const currentTab: ChartTab = !isLayer && activeTab === "egg" ? "all" : activeTab;

    const tabs: { key: ChartTab; label: string }[] = [
        { key: "all", label: "Semua Grafik" },
        { key: "feed", label: "Konsumsi Pakan" },
        { key: "mortality", label: "Mortalitas & Afkir" },
        ...(isLayer ? [{ key: "egg" as const, label: "Produksi Telur" }] : []),
    ];

    return (
        <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-gray-800">Grafik Performa Harian</h2>
                <div className="inline-flex flex-wrap rounded-lg border border-gray-200 bg-white p-0.5 text-xs shadow-2xs">
                    {tabs.map((tab) => (
                        <button
                            key={tab.key}
                            type="button"
                            onClick={() => setActiveTab(tab.key)}
                            className={`rounded-md px-3 py-1 font-medium transition-colors ${
                                currentTab === tab.key
                                    ? "bg-orange-500 text-white shadow-xs"
                                    : "text-gray-600 hover:bg-stone-50 hover:text-gray-900"
                            }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {currentTab === "all" ? (
                <div className="grid gap-4 xl:grid-cols-2">
                    <FeedChart data={feedChart} />
                    <MortalityChart data={mortalityChart} />
                    {isLayer && (
                        <div className="xl:col-span-2">
                            <EggChart data={eggChart} />
                        </div>
                    )}
                </div>
            ) : (
                <div>
                    {currentTab === "feed" && <FeedChart data={feedChart} />}
                    {currentTab === "mortality" && <MortalityChart data={mortalityChart} />}
                    {currentTab === "egg" && isLayer && <EggChart data={eggChart} />}
                </div>
            )}
        </div>
    );
}
