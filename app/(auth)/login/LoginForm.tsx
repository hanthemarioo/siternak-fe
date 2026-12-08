"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import FeatherIcon, { FeatherIconName } from "feather-icons-react";
import { login } from "@/lib/auth";

type FormDataType = {
    email: string;
    password: string;
};

const FEATURE_HIGHLIGHTS: { icon: FeatherIconName; title: string; desc: string }[] = [
    {
        icon: "clipboard",
        title: "Pencatatan Harian Terstruktur",
        desc: "Rekam pakan, air, bobot, suhu, dan produksi telur harian per kandang.",
    },
    {
        icon: "bar-chart-2",
        title: "Dashboard Monitoring",
        desc: "Pantau populasi, mortalitas, serta tren produksi secara visual dan cepat.",
    },
    {
        icon: "file-text",
        title: "Ekspor Laporan PDF & Excel",
        desc: "Unduh rekapitulasi performa Layer dan Grower siap cetak kapan saja.",
    },
];

export default function LoginForm() {
    const [formData, setFormData] = useState<FormDataType>({ email: "", password: "" });
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            await login(formData.email, formData.password);
            router.push("/dashboard");
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : "Terjadi kesalahan saat masuk.");
            setLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (error) setError("");
    };

    return (
        <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
            {/* Panel Kiri: Branding SiTernak (Mobile: Header Ringkas, Desktop: Full Split Panel) */}
            <div className="relative overflow-hidden bg-gradient-to-br from-orange-400 via-orange-500 to-amber-500 text-white px-6 py-8 sm:px-10 lg:px-14 lg:py-12 flex flex-col justify-between">
                <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
                <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-amber-200/20 blur-2xl" />

                <div className="relative z-10 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm border border-white/25 shadow-sm">
                        <FeatherIcon icon="feather" size={22} className="text-white" />
                    </div>
                    <div>
                        <span className="text-xl font-bold tracking-tight">SiTernak</span>
                        <p className="text-xs text-orange-50/90">Poultry Farm Management</p>
                    </div>
                </div>

                <div className="relative z-10 my-6 lg:my-auto space-y-6 max-w-lg">
                    <div className="space-y-3">
                        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight tracking-tight">
                            Sistem Pencatatan Digital Peternakan Ayam
                        </h1>
                        <p className="text-sm sm:text-base text-orange-50/95 leading-relaxed">
                            Kelola data operasional harian peternakan fase <span className="font-semibold">Layer</span> dan{" "}
                            <span className="font-semibold">Grower</span> secara terpusat, akurat, dan mudah dipantau.
                        </p>
                    </div>

                    <div className="hidden lg:grid gap-3 pt-2">
                        {FEATURE_HIGHLIGHTS.map((item) => (
                            <div
                                key={item.title}
                                className="flex items-start gap-3.5 rounded-xl bg-white/12 backdrop-blur-sm border border-white/15 p-3.5"
                            >
                                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/20">
                                    <FeatherIcon icon={item.icon} size={16} className="text-white" />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-white">{item.title}</p>
                                    <p className="text-xs text-orange-50/90 mt-0.5 leading-relaxed">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <p className="relative z-10 hidden lg:block text-xs text-orange-50/80">
                    &copy; {new Date().getFullYear()} SiTernak &middot; Sistem Informasi Peternakan Ayam
                </p>
            </div>

            {/* Panel Kanan: Form Login */}
            <div className="flex items-center justify-center px-5 py-10 sm:px-8 lg:px-12 bg-stone-50">
                <div className="w-full max-w-md rounded-2xl border border-stone-200/80 bg-white p-6 sm:p-8 shadow-sm">
                    <div className="mb-6">
                        <h2 className="text-2xl font-bold text-gray-900 tracking-tight">
                            Selamat Datang Kembali
                        </h2>
                        <p className="mt-1.5 text-sm text-gray-500">
                            Masuk ke akun Anda untuk mengakses dashboard dan pencatatan harian.
                        </p>
                    </div>

                    {error && (
                        <div
                            role="alert"
                            className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-700"
                        >
                            <FeatherIcon icon="alert-circle" size={18} className="shrink-0 mt-0.5 text-red-500" />
                            <span>{error}</span>
                        </div>
                    )}

                    <form className="space-y-4" onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
                                Alamat Email <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <span className="pointer-events-none absolute inset-y-0 left-0 flex w-10 items-center justify-center text-gray-400">
                                    <FeatherIcon icon="mail" size={17} />
                                </span>
                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    autoComplete="email"
                                    placeholder="nama@peternakan.com"
                                    className="w-full rounded-xl border border-gray-300 bg-white py-2.5 pl-10 pr-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-200 transition-colors"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1.5">
                                Kata Sandi <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <span className="pointer-events-none absolute inset-y-0 left-0 flex w-10 items-center justify-center text-gray-400">
                                    <FeatherIcon icon="lock" size={17} />
                                </span>
                                <input
                                    id="password"
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                    autoComplete="current-password"
                                    placeholder="Masukkan kata sandi"
                                    className="w-full rounded-xl border border-gray-300 bg-white py-2.5 pl-10 pr-10 text-sm text-gray-900 placeholder:text-gray-400 focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-200 transition-colors"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((prev) => !prev)}
                                    className="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-gray-400 hover:text-gray-600 transition-colors"
                                    aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
                                >
                                    <FeatherIcon icon={showPassword ? "eye-off" : "eye"} size={17} />
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-300 disabled:cursor-not-allowed disabled:opacity-60 transition-colors"
                        >
                            {loading ? (
                                <>
                                    <FeatherIcon icon="loader" size={16} className="animate-spin" />
                                    <span>Memproses...</span>
                                </>
                            ) : (
                                <>
                                    <span>Masuk</span>
                                    <FeatherIcon icon="arrow-right" size={16} />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-6 border-t border-gray-100 pt-4 text-center">
                        <p className="text-xs text-gray-500 flex items-center justify-center gap-1.5">
                            <FeatherIcon icon="shield" size={13} className="text-orange-500 shrink-0" />
                            <span>Akses terbatas. Hubungi Admin jika belum memiliki akun.</span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
