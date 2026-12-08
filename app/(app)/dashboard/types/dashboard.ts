export type DashboardFilters = {
    type: string;
    start_date: string;
    end_date: string;
    farm_id?: string;
    flock_id?: string;
    coop_id?: string;
};

export type ChartPoint = {
    date?: string;
    label?: string;
    total_feed?: number;
    total_mortality?: number;
    total_culling?: number;
    total_egg?: number;
    total_eggs?: number;
    marketable_eggs?: number;
    sorted_eggs?: number;
    spoiled_eggs?: number;
    broken_eggs?: number;
    egg_total?: number;
    value?: number;
};

export type DashboardPeriodSummary = {
    total_feed?: number;
    total_water?: number;
    total_mortality?: number;
    total_culling?: number;
    avg_body_weight_kg?: number;
    total_eggs?: number;
    marketable_eggs?: number;
    sorted_eggs?: number;
    spoiled_eggs?: number;
    broken_eggs?: number;
    egg_production_rate_percent?: number;
};

export type DashboardSummary = {
    total_farms?: number;
    total_flocks?: number;
    total_coops?: number;
    initial_population?: number;
    current_population?: number;
    mortality_rate_percent?: number;
    total_feed_today?: number;
    total_water_today?: number;
    total_mortality_today?: number;
    total_culling_today?: number;
    total_eggs_today?: number;
    marketable_eggs_today?: number;
    sorted_eggs_today?: number;
    spoiled_eggs_today?: number;
    broken_eggs_today?: number;
    period?: DashboardPeriodSummary;
};

export type SelectOption = {
    id: number;
    name: string;
};

export type DashboardData = {
    summary: DashboardSummary | null;
    feedChart: ChartPoint[];
    mortalityChart: ChartPoint[];
    eggChart: ChartPoint[];
    farms: SelectOption[];
    flocks: SelectOption[];
    coops: SelectOption[];
};
