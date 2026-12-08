"use client";

import { useState, useTransition } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import FeatherIcon from "feather-icons-react";
import type { DashboardFilters, SelectOption } from "../types/dashboard";

type DashboardFiltersProps = {
    filters: DashboardFilters;
    farms: SelectOption[];
    flocks: SelectOption[];
    coops: SelectOption[];
};

function optionLabel(item: SelectOption) {
    return item.name || `#${item.id}`;
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null;
}

function normalizeOptions(value: unknown): SelectOption[] {
    const rows = Array.isArray(value)
        ? value
        : isRecord(value) && Array.isArray(value.data)
            ? value.data
            : [];

    return rows.flatMap((row) => {
        if (!isRecord(row)) return [];

        const id = Number(row.id);
        if (!Number.isFinite(id)) return [];

        return [{
            id,
            name: String(row.name ?? row.house_code ?? row.code ?? id),
        }];
    });
}

async function fetchOptions(path: string, query: Record<string, string>) {
    const params = new URLSearchParams(query);
    const res = await fetch(`/api/proxy/${path}?${params.toString()}`);

    if (!res.ok) return [];
    return normalizeOptions((await res.json()).data);
}

const inputClass =
    "w-full rounded-lg border border-gray-200 bg-gray-50/70 px-2.5 py-1.5 text-xs sm:text-sm text-gray-800 focus:border-orange-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-100 transition-colors";

export default function DashboardFilters({ filters, farms, flocks, coops }: DashboardFiltersProps) {
    const router = useRouter();
    const pathname = usePathname();

    const [type, setType] = useState(filters.type);
    const [startDate, setStartDate] = useState(filters.start_date);
    const [endDate, setEndDate] = useState(filters.end_date);
    const [farmId, setFarmId] = useState(filters.farm_id ?? "");
    const [flockId, setFlockId] = useState(filters.flock_id ?? "");
    const [coopId, setCoopId] = useState(filters.coop_id ?? "");
    const [farmOptions, setFarmOptions] = useState(farms);
    const [flockOptions, setFlockOptions] = useState(flocks);
    const [coopOptions, setCoopOptions] = useState(coops);
    const [loadingKey, setLoadingKey] = useState<"farm" | "flock" | "coop" | null>(null);
    const [filterError, setFilterError] = useState<string | null>(null);
    const [isPending, startTransition] = useTransition();

    const hasInvalidDateRange = startDate !== "" && endDate !== "" && startDate > endDate;

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (hasInvalidDateRange) {
            setFilterError("Start Date tidak boleh lebih besar dari End Date.");
            return;
        }

        const params = new URLSearchParams();
        params.set("type", type);

        if (startDate) params.set("start_date", startDate);
        if (endDate) params.set("end_date", endDate);
        if (farmId) params.set("farm_id", farmId);
        if (flockId) params.set("flock_id", flockId);
        if (coopId) params.set("coop_id", coopId);

        setFilterError(null);

        startTransition(() => {
            router.push(`${pathname}?${params.toString()}`);
            router.refresh();
        });
    };

    const handleTypeChange = async (event: ChangeEvent<HTMLSelectElement>) => {
        const nextType = event.target.value;

        setType(nextType);
        setFilterError(null);
        setFarmId("");
        setFlockId("");
        setCoopId("");
        setFlockOptions([]);
        setCoopOptions([]);
        setLoadingKey("farm");
        setFarmOptions(await fetchOptions("farms", { type: nextType }));
        setLoadingKey(null);
    };

    const handleFarmChange = async (event: ChangeEvent<HTMLSelectElement>) => {
        const nextFarmId = event.target.value;

        setFarmId(nextFarmId);
        setFilterError(null);
        setFlockId("");
        setCoopId("");
        setCoopOptions([]);

        if (!nextFarmId) {
            setFlockOptions([]);
            return;
        }

        setLoadingKey("flock");
        setFlockOptions(await fetchOptions("flocks", { farm_id: nextFarmId }));
        setLoadingKey(null);
    };

    const handleFlockChange = async (event: ChangeEvent<HTMLSelectElement>) => {
        const nextFlockId = event.target.value;

        setFlockId(nextFlockId);
        setFilterError(null);
        setCoopId("");

        if (!nextFlockId) {
            setCoopOptions([]);
            return;
        }

        setLoadingKey("coop");
        setCoopOptions(await fetchOptions("coops", { flock_id: nextFlockId }));
        setLoadingKey(null);
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-gray-200/80 bg-white p-3 shadow-sm"
        >
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2.5 items-end">
                <label className="space-y-1 text-xs font-medium text-gray-600">
                    <span>Tipe</span>
                    <select name="type" value={type} onChange={handleTypeChange} className={inputClass}>
                        <option value="layer">Layer</option>
                        <option value="grower">Grower</option>
                    </select>
                </label>

                <label className="space-y-1 text-xs font-medium text-gray-600">
                    <span>Dari Tanggal</span>
                    <input
                        name="start_date"
                        type="date"
                        value={startDate}
                        max={endDate || undefined}
                        aria-invalid={hasInvalidDateRange}
                        onChange={(event) => {
                            setStartDate(event.target.value);
                            setFilterError(null);
                        }}
                        className={`${inputClass} ${
                            hasInvalidDateRange ? "border-red-400 bg-red-50" : ""
                        }`}
                    />
                </label>

                <label className="space-y-1 text-xs font-medium text-gray-600">
                    <span>Sampai Tanggal</span>
                    <input
                        name="end_date"
                        type="date"
                        value={endDate}
                        min={startDate || undefined}
                        aria-invalid={hasInvalidDateRange}
                        onChange={(event) => {
                            setEndDate(event.target.value);
                            setFilterError(null);
                        }}
                        className={`${inputClass} ${
                            hasInvalidDateRange ? "border-red-400 bg-red-50" : ""
                        }`}
                    />
                </label>

                <label className="space-y-1 text-xs font-medium text-gray-600">
                    <span>Farm</span>
                    <select name="farm_id" value={farmId} onChange={handleFarmChange} className={inputClass}>
                        <option value="">{loadingKey === "farm" ? "Memuat..." : "Semua Farm"}</option>
                        {farmOptions.map((farm) => (
                            <option key={farm.id} value={farm.id}>{optionLabel(farm)}</option>
                        ))}
                    </select>
                </label>

                <label className="space-y-1 text-xs font-medium text-gray-600">
                    <span>Flock</span>
                    <select name="flock_id" value={flockId} onChange={handleFlockChange} className={inputClass}>
                        <option value="">{loadingKey === "flock" ? "Memuat..." : "Semua Flock"}</option>
                        {flockOptions.map((flock) => (
                            <option key={flock.id} value={flock.id}>{optionLabel(flock)}</option>
                        ))}
                    </select>
                </label>

                <label className="space-y-1 text-xs font-medium text-gray-600">
                    <span>Kandang</span>
                    <select
                        name="coop_id"
                        value={coopId}
                        onChange={(event) => {
                            setCoopId(event.target.value);
                            setFilterError(null);
                        }}
                        className={inputClass}
                    >
                        <option value="">{loadingKey === "coop" ? "Memuat..." : "Semua Kandang"}</option>
                        {coopOptions.map((coop) => (
                            <option key={coop.id} value={coop.id}>{optionLabel(coop)}</option>
                        ))}
                    </select>
                </label>

                <div className="col-span-2 sm:col-span-3 lg:col-span-1 flex items-center gap-2">
                    <button
                        type="submit"
                        disabled={isPending}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-orange-500 px-3 py-1.5 text-xs sm:text-sm font-semibold text-white hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60 transition-colors"
                    >
                        <FeatherIcon icon="filter" size={14} />
                        <span>{isPending ? "..." : "Filter"}</span>
                    </button>
                    <a
                        href="/dashboard"
                        title="Reset Filter"
                        className="inline-flex items-center justify-center rounded-lg border border-gray-200 bg-white px-2.5 py-1.5 text-xs sm:text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
                    >
                        <FeatherIcon icon="rotate-ccw" size={14} />
                    </a>
                </div>
            </div>

            {(hasInvalidDateRange || filterError) && (
                <p className="mt-2 text-xs font-medium text-red-600">
                    {filterError ?? "Start Date tidak boleh lebih besar dari End Date."}
                </p>
            )}
        </form>
    );
}
