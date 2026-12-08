import FeatherIcon from "feather-icons-react";
import type { DashboardSummary } from "../types/dashboard";

type SummaryCardsProps = {
    data: DashboardSummary | null;
    farmType: string;
};

function fmt(value: number | undefined, decimals = 0) {
    const num = Number(value ?? 0);
    return num.toLocaleString("id-ID", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
    });
}

export default function SummaryCards({ data, farmType }: SummaryCardsProps) {
    if (!data) {
        return (
            <div className="rounded-xl border border-dashed border-gray-300 bg-white p-5 text-sm text-gray-500">
                Ringkasan data dashboard belum tersedia.
            </div>
        );
    }

    const isLayer = farmType === "layer";
    const initialPop = data.initial_population ?? 0;
    const currentPop = data.current_population ?? 0;
    const survivalPercent = initialPop > 0 ? ((currentPop / initialPop) * 100).toFixed(1) : "0.0";

    const gridCols = isLayer
        ? "grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
        : "grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4";

    return (
        <div className={gridCols}>
            {/* 1. Aset Terdaftar */}
            <div className="rounded-xl border border-gray-200/80 bg-white p-4 shadow-sm flex flex-col justify-between">
                <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                        Aset Terdaftar
                    </span>
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-50 text-sky-600">
                        <FeatherIcon icon="home" size={16} />
                    </div>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-lg bg-stone-50 py-1.5 px-1">
                        <p className="text-lg font-bold text-gray-900">{fmt(data.total_farms)}</p>
                        <p className="text-[11px] text-gray-500">Farm</p>
                    </div>
                    <div className="rounded-lg bg-stone-50 py-1.5 px-1">
                        <p className="text-lg font-bold text-gray-900">{fmt(data.total_flocks)}</p>
                        <p className="text-[11px] text-gray-500">Flock</p>
                    </div>
                    <div className="rounded-lg bg-stone-50 py-1.5 px-1">
                        <p className="text-lg font-bold text-gray-900">{fmt(data.total_coops)}</p>
                        <p className="text-[11px] text-gray-500">Kandang</p>
                    </div>
                </div>
            </div>

            {/* 2. Populasi Ayam */}
            <div className="rounded-xl border border-gray-200/80 bg-white p-4 shadow-sm flex flex-col justify-between">
                <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                        Populasi Ayam
                    </span>
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                        <FeatherIcon icon="layers" size={16} />
                    </div>
                </div>
                <div className="mt-2.5">
                    <div className="flex items-baseline gap-1.5">
                        <span className="text-2xl font-bold text-gray-900">{fmt(currentPop)}</span>
                        <span className="text-xs font-medium text-gray-500">ekor</span>
                    </div>
                    <p className="mt-1 text-xs text-gray-500">
                        Awal: <span className="font-medium text-gray-700">{fmt(initialPop)}</span>{" "}
                        <span className="text-emerald-600 font-medium">({survivalPercent}% hidup)</span>
                    </p>
                </div>
            </div>

            {/* 3. Kesehatan & Mortalitas */}
            <div className="rounded-xl border border-gray-200/80 bg-white p-4 shadow-sm flex flex-col justify-between">
                <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                        Mortalitas
                    </span>
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-50 text-rose-500">
                        <FeatherIcon icon="activity" size={16} />
                    </div>
                </div>
                <div className="mt-2.5">
                    <div className="flex items-baseline gap-1.5">
                        <span className="text-2xl font-bold text-gray-900">
                            {fmt(data.mortality_rate_percent, 2)}%
                        </span>
                        <span className="text-xs font-medium text-gray-500">total</span>
                    </div>
                    <p className="mt-1 text-xs text-gray-500">
                        Hari ini: <span className="font-medium text-rose-600">{fmt(data.total_mortality_today)} mati</span>
                        {" · "}
                        <span className="font-medium text-amber-600">{fmt(data.total_culling_today)} afkir</span>
                    </p>
                </div>
            </div>

            {/* 4. Konsumsi Hari Ini */}
            <div className="rounded-xl border border-gray-200/80 bg-white p-4 shadow-sm flex flex-col justify-between">
                <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                        Konsumsi Hari Ini
                    </span>
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-50 text-orange-500">
                        <FeatherIcon icon="droplet" size={16} />
                    </div>
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-2">
                    <div>
                        <p className="text-lg font-bold text-gray-900">{fmt(data.total_feed_today, 1)}</p>
                        <p className="text-[11px] text-gray-500">Pakan (kg)</p>
                    </div>
                    <div>
                        <p className="text-lg font-bold text-gray-900">{fmt(data.total_water_today, 1)}</p>
                        <p className="text-[11px] text-gray-500">Minum (L)</p>
                    </div>
                </div>
            </div>

            {/* 5. Produksi Telur Hari Ini (Khusus Layer) */}
            {isLayer && (
                <div className="rounded-xl border border-gray-200/80 bg-white p-4 shadow-sm flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                            Telur Hari Ini
                        </span>
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
                            <FeatherIcon icon="sun" size={16} />
                        </div>
                    </div>
                    <div className="mt-2.5">
                        <div className="flex items-baseline gap-1.5">
                            <span className="text-2xl font-bold text-gray-900">
                                {fmt(data.total_eggs_today)}
                            </span>
                            <span className="text-xs font-medium text-gray-500">butir</span>
                        </div>
                        <p className="mt-1 text-xs text-gray-500">
                            Layak jual: <span className="font-medium text-emerald-600">{fmt(data.marketable_eggs_today)}</span>
                            {" · "}
                            HDP: <span className="font-medium text-gray-700">{fmt(data.period?.egg_production_rate_percent, 1)}%</span>
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
}
