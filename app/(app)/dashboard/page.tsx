import DashboardFilters from "./components/DashboardFilters";
import SummaryCards from "./components/SummaryCards";
import EggBreakdownCard from "./components/EggBreakdownCard";
import DashboardCharts from "./components/DashboardCharts";
import { getDashboardData } from "./services/dashboard.service";
import type { DashboardFilters as DashboardFilterValues } from "./types/dashboard";

type DashboardPageProps = {
    searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function first(value: string | string[] | undefined) {
    return Array.isArray(value) ? value[0] : value;
}

function today() {
    return new Date().toISOString().slice(0, 10);
}

function isDateInputValue(value: string | undefined): value is string {
    if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

    const date = new Date(`${value}T00:00:00.000Z`);
    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function firstDayOfMonth(date: string) {
    return `${date.slice(0, 8)}01`;
}

export default async function DashboardPage({ searchParams }: DashboardPageProps) {
    const params = await searchParams;
    const requestedEndDate = first(params.end_date);
    const endDate = isDateInputValue(requestedEndDate) ? requestedEndDate : today();
    const requestedStartDate = first(params.start_date);
    const fallbackStartDate = firstDayOfMonth(endDate);
    const startDate = isDateInputValue(requestedStartDate) ? requestedStartDate : fallbackStartDate;
    const normalizedEndDate = startDate > endDate ? startDate : endDate;

    const filters: DashboardFilterValues = {
        type: first(params.type) || "layer",
        start_date: startDate,
        end_date: normalizedEndDate,
        farm_id: first(params.farm_id),
        flock_id: first(params.flock_id),
        coop_id: first(params.coop_id),
    };

    const dashboard = await getDashboardData(filters);
    const isLayer = filters.type === "layer";

    return (
        <div className="min-h-screen p-4 sm:p-6">
            <div className="mx-auto max-w-7xl space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                        <h1 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
                            Dashboard Monitoring
                        </h1>
                        <p className="text-xs sm:text-sm text-gray-500">
                            Ringkasan performa peternakan fase{" "}
                            <span className="font-semibold capitalize text-orange-600">{filters.type}</span>
                        </p>
                    </div>
                </div>

                <DashboardFilters
                    filters={filters}
                    farms={dashboard.farms}
                    flocks={dashboard.flocks}
                    coops={dashboard.coops}
                />

                <SummaryCards data={dashboard.summary} farmType={filters.type} />

                <DashboardCharts
                    farmType={filters.type}
                    feedChart={dashboard.feedChart}
                    mortalityChart={dashboard.mortalityChart}
                    eggChart={dashboard.eggChart}
                />

                {isLayer && (
                    <EggBreakdownCard
                        key={`${filters.start_date}-${filters.end_date}-${filters.farm_id ?? ""}-${filters.flock_id ?? ""}-${filters.coop_id ?? ""}`}
                        data={dashboard.summary}
                    />
                )}
            </div>
        </div>
    );
}
