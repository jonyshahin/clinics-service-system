import { dashboard } from '@/routes';
import { type SharedData } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { useState } from 'react';

// TODO: If you want later, we can hook this toggle to your real app locale (Laravel localization / Inertia shared props) instead of component state.

export default function Welcome() {
    const { auth } = usePage<SharedData>().props;
    const year = new Date().getFullYear();
    const [locale, setLocale] = useState<'en' | 'ar'>('en');
    const isArabic = locale === 'ar';

    return (
        <>
            <Head title={isArabic ? 'بايوتك للأمراض الجلدية' : 'BioTech Dermatology'}>
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600"
                    rel="stylesheet"
                />

                {/* Fade-in animation */}
                <style>
                    {`
                    @keyframes fadeIn {
                        from { opacity: 0; transform: translateY(10px); }
                        to { opacity: 1; transform: translateY(0); }
                    }
                    .fade-in { 
                        animation: fadeIn 0.9s ease-out forwards; 
                    }
                    .fade-in-slow {
                        animation: fadeIn 1.4s ease-out forwards; 
                    }
                    `}
                </style>
            </Head>

            <div
                className="flex min-h-screen flex-col bg-[#fff9f3] text-[#3c2b18] dark:bg-[#050304] dark:text-[#f9f5ee] fade-in"
                dir={isArabic ? 'rtl' : 'ltr'}
            >
                {/* Header (Logo + language toggle) */}
                <header className="border-b border-[#f1e0cf]/80 bg-white/70 backdrop-blur-md dark:border-[#2a2118] dark:bg-[#080506]/80 fade-in">
                    <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
                        <div className="flex items-center gap-3">
                            <img
                                src="/images/biotech-logo.png"
                                alt={isArabic ? 'بايوتك للأمراض الجلدية' : 'BioTech Dermatology'}
                                className="h-10 w-auto lg:h-12 fade-in-slow"
                            />
                        </div>

                        {/* Language toggle */}
                        <div className="flex items-center gap-1 text-xs font-medium">
                            <button
                                type="button"
                                onClick={() => setLocale('en')}
                                className={`rounded-full px-3 py-1 uppercase tracking-[0.16em] transition ${
                                    !isArabic
                                        ? 'bg-[#d87b16] text-white shadow-sm'
                                        : 'bg-transparent text-[#7a5c3e] hover:text-[#d87b16] dark:text-[#f7e2c3] dark:hover:text-[#f9a046]'
                                }`}
                            >
                                EN
                            </button>
                            <button
                                type="button"
                                onClick={() => setLocale('ar')}
                                className={`rounded-full px-3 py-1 tracking-[0.16em] transition ${
                                    isArabic
                                        ? 'bg-[#d87b16] text-white shadow-sm'
                                        : 'bg-transparent text-[#7a5c3e] hover:text-[#d87b16] dark:text-[#f7e2c3] dark:hover:text-[#f9a046]'
                                }`}
                            >
                                عـ
                            </button>
                        </div>
                    </div>
                </header>

                {/* Main hero */}
                <main className="flex flex-1 items-center justify-center px-4 py-10 lg:px-6 lg:py-16 fade-in-slow">
                    <section className="relative mx-auto grid w-full max-w-5xl gap-10 lg:grid-cols-2 lg:items-center">
                        {/* Background decoration */}
                        <div className="pointer-events-none absolute inset-0 -z-10">
                            <div className="absolute -left-16 top-10 h-48 w-48 rounded-full bg-[#ffe8c7]/60 blur-3xl fade-in" />
                            <div className="absolute bottom-0 right-0 h-56 w-56 rounded-full bg-[#fbe0bf]/60 blur-3xl fade-in-slow" />
                        </div>

                        {/* Text column */}
                        <div className="space-y-6 fade-in">
                            <div className="inline-flex items-center gap-2 rounded-full border border-[#f1e0cf] bg-white/70 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[#9a6a35] shadow-sm dark:border-[#2e2218] dark:bg-[#0d0705]/80 dark:text-[#f0cfa0]">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#d87b16]" />
                                {isArabic
                                    ? 'نظام خدمة عيادات بايوتك'
                                    : 'BioTech Clinics Service System'}
                            </div>

                            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl fade-in-slow">
                                {isArabic ? 'مرحباً بكم في ' : 'Welcome to '}
                                <span className="text-[#d87b16]">
                                    {isArabic
                                        ? 'بايوتك للأمراض الجلدية'
                                        : 'BioTech Dermatology'}
                                </span>
                            </h1>

                            <p className="max-w-lg text-sm leading-relaxed text-[#6f5637] dark:text-[#e3d2be] fade-in-slow">
                                {isArabic
                                    ? 'منصة رقمية مخصصة لعيادات الأمراض الجلدية والأطباء وعلامات التجميل، مصممة لتنظيم العمل داخل العيادة، وتحسين تجربة المراجعين، وتوحيد معلومات المنتجات الاحترافية مثل Fillmed.'
                                    : 'A dedicated digital platform for dermatology clinics, doctors, and aesthetic brands—designed to organize your practice, enhance patient experiences, and centralize premium product knowledge like Fillmed.'}
                            </p>

                            {/* Info Cards */}
                            <div className="grid gap-4 text-sm sm:grid-cols-3 fade-in">
                                <div className="rounded-2xl border border-[#f1e0cf] bg-white/80 p-3 shadow-sm dark:border-[#2d2118] dark:bg-[#0c0604]">
                                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#b36b26] dark:text-[#f7b064]">
                                        {isArabic ? 'العيادات' : 'Clinics'}
                                    </p>
                                    <p className="mt-1 text-xs text-[#75553a] dark:text-[#e5d1bc]">
                                        {isArabic
                                            ? 'مراكز الأمراض الجلدية والتجميل.'
                                            : 'Dermatology & aesthetics centers.'}
                                    </p>
                                </div>
                                <div className="rounded-2xl border border-[#f1e0cf] bg-white/80 p-3 shadow-sm dark:border-[#2d2118] dark:bg-[#0c0604]">
                                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#b36b26] dark:text-[#f7b064]">
                                        {isArabic ? 'التدريب' : 'Training'}
                                    </p>
                                    <p className="mt-1 text-xs text-[#75553a] dark:text-[#e5d1bc]">
                                        {isArabic
                                            ? 'دورات وبروتوكولات ومحتوى تعليمي منظم.'
                                            : 'Courses, protocols & education.'}
                                    </p>
                                </div>
                                <div className="rounded-2xl border border-[#f1e0cf] bg-white/80 p-3 shadow-sm dark:border-[#2d2118] dark:bg-[#0c0604]">
                                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#b36b26] dark:text-[#f7b064]">
                                        {isArabic ? 'المنتجات' : 'Products'}
                                    </p>
                                    <p className="mt-1 text-xs text-[#75553a] dark:text-[#e5d1bc]">
                                        {isArabic
                                            ? 'تشمل منتجات Fillmed وغيرها من العلامات الاحترافية.'
                                            : 'Includes professional brands such as Fillmed.'}
                                    </p>
                                </div>
                            </div>

                            {/* Dashboard button (only if logged in) */}
                            {auth.user && (
                                <Link
                                    href={dashboard()}
                                    className="inline-flex items-center justify-center rounded-full bg-[#d87b16] px-6 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-[#bf6a12] fade-in-slow"
                                >
                                    {isArabic ? 'الدخول إلى لوحة التحكم' : 'Go to Dashboard'}
                                </Link>
                            )}
                        </div>

                        {/* Right Detail Card */}
                        <div className="relative fade-in-slow">
                            <div className="relative mx-auto max-w-md rounded-3xl border border-[#f1e0cf] bg-white/90 p-6 shadow-[0_18px_45px_rgba(122,82,40,0.15)] backdrop-blur-sm dark:border-[#2c2117] dark:bg-[#080405]/90 fade-in">
                                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#b36b26] dark:text-[#f7b064]">
                                    {isArabic ? 'نظرة عامة على النظام' : 'System Overview'}
                                </p>
                                <p className="mt-1 text-xs text-[#7b5b3e] dark:text-[#e3c5a3]">
                                    {isArabic
                                        ? 'بيئة رقمية موحدة لعيادات الأمراض الجلدية.'
                                        : 'A unified digital environment for dermatology clinics.'}
                                </p>

                                <div className="mt-5 grid grid-cols-3 gap-3 text-center text-xs fade-in">
                                    <div className="rounded-2xl bg-[#fff6ea] px-3 py-3 dark:bg-[#1b1009]">
                                        <p className="text-[11px] text-[#9d6b38] dark:text-[#f3c693]">
                                            {isArabic ? 'العيادات' : 'Clinics'}
                                        </p>
                                        <p className="mt-1 text-lg font-semibold">24</p>
                                    </div>
                                    <div className="rounded-2xl bg-[#fff6ea] px-3 py-3 dark:bg-[#1b1009]">
                                        <p className="text-[11px] text-[#9d6b38] dark:text-[#f3c693]">
                                            {isArabic ? 'الأطباء' : 'Doctors'}
                                        </p>
                                        <p className="mt-1 text-lg font-semibold">120+</p>
                                    </div>
                                    <div className="rounded-2xl bg-[#fff6ea] px-3 py-3 dark:bg-[#1b1009]">
                                        <p className="text-[11px] text-[#9d6b38] dark:text-[#f3c693]">
                                            {isArabic ? 'البرامج التدريبية' : 'Trainings'}
                                        </p>
                                        <p className="mt-1 text-lg font-semibold">45</p>
                                    </div>
                                </div>

                                <div className="mt-4 rounded-2xl border border-dashed border-[#f1e0cf] bg-[#fffaf4] p-4 text-xs dark:border-[#3b2a18] dark:bg-[#120a06] fade-in-slow">
                                    <p className="font-medium text-[#b36b26] dark:text-[#f7b064]">
                                        {isArabic ? 'مصمم لخدمة العيادات' : 'Built for Clinics'}
                                    </p>
                                    <ul className="mt-2 space-y-1.5">
                                        <li className="flex items-start gap-2">
                                            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#d87b16]" />
                                            <span>
                                                {isArabic
                                                    ? 'إدارة مركزية لبيانات العيادة والملفات.'
                                                    : 'Central management of clinic data & documents.'}
                                            </span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#d87b16]" />
                                            <span>
                                                {isArabic
                                                    ? 'مواد تدريبية ووحدات تعليمية منظمة.'
                                                    : 'Training material & learning modules.'}
                                            </span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#d87b16]" />
                                            <span>
                                                {isArabic
                                                    ? 'مكتبة علمية للمنتجات (Fillmed وغيرها).'
                                                    : 'Product knowledge library (Fillmed & more).'}
                                            </span>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </section>
                </main>

                {/* Footer */}
                <footer className="border-t border-[#f1e0cf] bg-white/80 py-4 text-center text-[11px] text-[#8b6a47] backdrop-blur-sm dark:border-[#2a2118] dark:bg-[#050304]/90 dark:text-[#d4b797] fade-in">
                    {isArabic
                        ? `© ${year} بايوتك للأمراض الجلدية. جميع الحقوق محفوظة.`
                        : `© ${year} BioTech Dermatology. All rights reserved.`}
                </footer>
            </div>
        </>
    );
}
