import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';

export default function UnadClinicWelcome() {
    const year = new Date().getFullYear();
    const [locale, setLocale] = useState<'en' | 'ar'>('en');
    const isArabic = locale === 'ar';

    const clinicNameEn = 'Unad Clinic';
    const clinicNameAr = 'عيادة أوناد';
    const cityEn = 'Erbil, Iraq';
    const cityAr = 'أربيل، العراق';

    return (
        <>
            <Head title={isArabic ? clinicNameAr : clinicNameEn}>
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600"
                    rel="stylesheet"
                />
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
                {/* Top header: BioTech + language toggle */}
                <header className="border-b border-[#f1e0cf]/80 bg-white/70 backdrop-blur-md dark:border-[#2a2118] dark:bg-[#080506]/80">
                    <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 lg:px-6">
                        <div className="flex items-center gap-3">
                            <img
                                src="/images/biotech-logo.png"
                                alt={isArabic ? 'بايوتك للأمراض الجلدية' : 'BioTech Dermatology'}
                                className="h-7 w-auto lg:h-9 fade-in-slow"
                            />
                            <div className="hidden text-[11px] leading-tight text-[#9a6a35] sm:block dark:text-[#f5ddb9]">
                                <p className="uppercase tracking-[0.18em]">
                                    {isArabic
                                        ? 'منصة عيادات بايوتك'
                                        : 'BioTech Clinics Platform'}
                                </p>
                                <p className="text-[11px]">
                                    {isArabic
                                        ? 'تجربة تجريبية لصفحة عيادة'
                                        : 'Demo welcome page for a clinic'}
                                </p>
                            </div>
                        </div>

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

                {/* Main content */}
                <main className="flex flex-1 items-center justify-center px-4 py-8 lg:px-6 lg:py-12 fade-in-slow">
                    <section className="relative mx-auto flex w-full max-w-6xl flex-col gap-6 lg:flex-row">
                        {/* Background blobs */}
                        <div className="pointer-events-none absolute inset-0 -z-10">
                            <div className="absolute -left-10 top-0 h-40 w-40 rounded-full bg-[#ffe8c7]/60 blur-3xl" />
                            <div className="absolute bottom-0 right-0 h-56 w-56 rounded-full bg-[#fbe0bf]/60 blur-3xl" />
                        </div>

                        {/* Clinic hero card */}
                        <div className="flex-1 fade-in">
                            <div className="rounded-3xl border border-[#f1e0cf] bg-white/90 p-6 shadow-[0_18px_45px_rgba(122,82,40,0.12)] backdrop-blur-sm dark:border-[#2e2218] dark:bg-[#0a0403]/90">
                                {/* Clinic header */}
                                <div className="flex items-start gap-4">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fff1dd] text-base font-semibold text-[#b46319] shadow-sm dark:bg-[#271509] dark:text-[#ffc26b]">
                                        UC
                                    </div>
                                    <div className="flex-1 space-y-1">
                                        <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
                                            {isArabic ? clinicNameAr : clinicNameEn}
                                        </h1>
                                        <p className="text-xs text-[#7b5b3e] dark:text-[#e3c5a3]">
                                            {isArabic
                                                ? 'عيادة جلدية وتجميل متقدمة'
                                                : 'Advanced Dermatology & Aesthetic Clinic'}
                                        </p>
                                        <p className="text-[11px] text-[#9a744d] dark:text-[#f1d2aa]">
                                            {isArabic ? cityAr : cityEn}
                                        </p>
                                    </div>
                                    <span className="rounded-full bg-[#fff2e2] px-3 py-1 text-[11px] font-medium text-[#b36b26] dark:bg-[#2a170a] dark:text-[#ffc98b]">
                                        {isArabic ? 'صفحة تجريبية' : 'Demo View'}
                                    </span>
                                </div>

                                {/* Tagline */}
                                <p className="mt-4 text-sm leading-relaxed text-[#6f5637] dark:text-[#e5cfb7]">
                                    {isArabic
                                        ? 'توفر عيادة أوناد حلولاً متقدمة للأمراض الجلدية والتجميل، مع التركيز على النتائج الطبيعية وتجربة مريض مريحة، ضمن منظومة بايوتك للأمراض الجلدية.'
                                        : 'Unad Clinic provides advanced dermatology and aesthetic solutions, focused on natural results and a comfortable patient journey, powered by the BioTech Dermatology ecosystem.'}
                                </p>

                                {/* Clinic info grid */}
                                <div className="mt-6 grid gap-4 text-xs sm:grid-cols-3">
                                    <div className="rounded-2xl bg-[#fff6ea] p-3 dark:bg-[#1a1009]">
                                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#b36b26] dark:text-[#f7b064]">
                                            {isArabic ? 'التخصصات' : 'Specialties'}
                                        </p>
                                        <ul className="mt-2 space-y-1 text-[#75553a] dark:text-[#e5d1bc]">
                                            <li>
                                                {isArabic
                                                    ? 'الأمراض الجلدية السريرية'
                                                    : 'Clinical Dermatology'}
                                            </li>
                                            <li>
                                                {isArabic
                                                    ? 'التجميل غير الجراحي'
                                                    : 'Non-surgical Aesthetics'}
                                            </li>
                                            <li>
                                                {isArabic
                                                    ? 'علاجات الحقن (مثل Fillmed)'
                                                    : 'Injectables (e.g. Fillmed)'}
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="rounded-2xl bg-[#fff6ea] p-3 dark:bg-[#1a1009]">
                                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#b36b26] dark:text-[#f7b064]">
                                            {isArabic ? 'ساعات العمل' : 'Working Hours'}
                                        </p>
                                        <ul className="mt-2 space-y-1 text-[#75553a] dark:text-[#e5d1bc]">
                                            <li>
                                                {isArabic
                                                    ? 'السبت – الخميس: ٩:٠٠ ص – ٨:٠٠ م'
                                                    : 'Sat – Thu: 9:00 AM – 8:00 PM'}
                                            </li>
                                            <li>
                                                {isArabic
                                                    ? 'الجمعة: حسب المواعيد'
                                                    : 'Friday: By appointment'}
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="rounded-2xl bg-[#fff6ea] p-3 dark:bg-[#1a1009]">
                                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#b36b26] dark:text-[#f7b064]">
                                            {isArabic ? 'التواصل' : 'Contact'}
                                        </p>
                                        <ul className="mt-2 space-y-1 text-[#75553a] dark:text-[#e5d1bc]">
                                            <li>
                                                {isArabic ? 'الهاتف:' : 'Phone:'}{' '}
                                                +964 750 000 0000
                                            </li>
                                            <li>
                                                {isArabic ? 'البريد الإلكتروني:' : 'Email:'}{' '}
                                                info@unadclinic.com
                                            </li>
                                            <li>
                                                {isArabic
                                                    ? 'اللغة: العربية / الإنجليزية'
                                                    : 'Languages: Arabic / English'}
                                            </li>
                                        </ul>
                                    </div>
                                </div>

                                {/* Demo CTA */}
                                <div className="mt-6 flex flex-wrap items-center gap-3">
                                    <button
                                        type="button"
                                        className="inline-flex items-center justify-center rounded-full bg-[#d87b16] px-6 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-[#bf6a12] fade-in-slow"
                                    >
                                        {isArabic ? 'استعراض لوحة عيادة أوناد' : 'View Unad Clinic Dashboard'}
                                    </button>
                                    <span className="text-[11px] text-[#8b6a47] dark:text-[#e0c39e]">
                                        {isArabic
                                            ? 'هذه صفحة تجريبية توضيحية لما تراه العيادة عند الدخول إلى النظام.'
                                            : 'This is a demo view showing how a clinic might see its welcome screen.'}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Right side: stats + schedule */}
                        <div className="flex w-full flex-col gap-4 lg:w-80 fade-in-slow">
                            {/* Stats */}
                            <div className="rounded-3xl border border-[#f1e0cf] bg-white/90 p-4 shadow-sm dark:border-[#2e2218] dark:bg-[#090405]/90">
                                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#b36b26] dark:text-[#f7b064]">
                                    {isArabic ? 'ملخص اليوم' : 'Today at a Glance'}
                                </p>
                                <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
                                    <div className="rounded-2xl bg-[#fff6ea] px-2 py-3 dark:bg-[#1b1009]">
                                        <p className="text-[11px] text-[#9d6b38] dark:text-[#f3c693]">
                                            {isArabic ? 'الزيارات' : 'Visits'}
                                        </p>
                                        <p className="mt-1 text-lg font-semibold">18</p>
                                    </div>
                                    <div className="rounded-2xl bg-[#fff6ea] px-2 py-3 dark:bg-[#1b1009]">
                                        <p className="text-[11px] text-[#9d6b38] dark:text-[#f3c693]">
                                            {isArabic ? 'الاستشارات' : 'Consults'}
                                        </p>
                                        <p className="mt-1 text-lg font-semibold">7</p>
                                    </div>
                                    <div className="rounded-2xl bg-[#fff6ea] px-2 py-3 dark:bg-[#1b1009]">
                                        <p className="text-[11px] text-[#9d6b38] dark:text-[#f3c693]">
                                            {isArabic ? 'الإجراءات' : 'Procedures'}
                                        </p>
                                        <p className="mt-1 text-lg font-semibold">5</p>
                                    </div>
                                </div>
                            </div>

                            {/* Schedule */}
                            <div className="rounded-3xl border border-[#f1e0cf] bg-white/90 p-4 shadow-sm dark:border-[#2e2218] dark:bg-[#090405]/90">
                                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#b36b26] dark:text-[#f7b064]">
                                    {isArabic ? 'جدول اليوم' : "Today's Schedule"}
                                </p>
                                <ul className="mt-3 space-y-3 text-xs text-[#75553a] dark:text-[#e5d1bc]">
                                    <li className="flex items-start justify-between gap-2">
                                        <div>
                                            <p className="font-medium">
                                                {isArabic ? 'استشارة جلدية' : 'Dermatology Consult'}
                                            </p>
                                            <p className="text-[11px] text-[#a17a54] dark:text-[#f0cda1]">
                                                {isArabic ? 'المريضة: سارة م.' : 'Patient: Sarah M.'}
                                            </p>
                                        </div>
                                        <span className="rounded-full bg-[#fff1dd] px-2 py-1 text-[11px] text-[#9d6b38] dark:bg-[#261509] dark:text-[#f6c487]">
                                            10:00
                                        </span>
                                    </li>
                                    <li className="flex items-start justify-between gap-2">
                                        <div>
                                            <p className="font-medium">
                                                {isArabic ? 'جلسة ميزوثيرابي' : 'Mesotherapy Session'}
                                            </p>
                                            <p className="text-[11px] text-[#a17a54] dark:text-[#f0cda1]">
                                                {isArabic ? 'المريضة: رنا ك.' : 'Patient: Rana K.'}
                                            </p>
                                        </div>
                                        <span className="rounded-full bg-[#fff1dd] px-2 py-1 text-[11px] text-[#9d6b38] dark:bg-[#261509] dark:text-[#f6c487]">
                                            12:30
                                        </span>
                                    </li>
                                    <li className="flex items-start justify-between gap-2">
                                        <div>
                                            <p className="font-medium">
                                                {isArabic ? 'متابعة علاج Fillmed' : 'Fillmed Follow-up'}
                                            </p>
                                            <p className="text-[11px] text-[#a17a54] dark:text-[#f0cda1]">
                                                {isArabic ? 'المريض: أحمد ن.' : 'Patient: Ahmed N.'}
                                            </p>
                                        </div>
                                        <span className="rounded-full bg-[#fff1dd] px-2 py-1 text-[11px] text-[#9d6b38] dark:bg-[#261509] dark:text-[#f6c487]">
                                            16:00
                                        </span>
                                    </li>
                                </ul>
                            </div>

                            {/* Team */}
                            <div className="rounded-3xl border border-[#f1e0cf] bg-white/90 p-4 shadow-sm dark:border-[#2e2218] dark:bg-[#090405]/90">
                                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#b36b26] dark:text-[#f7b064]">
                                    {isArabic ? 'فريق العيادة' : 'Clinic Team'}
                                </p>
                                <div className="mt-3 space-y-2 text-xs text-[#75553a] dark:text-[#e5d1bc]">
                                    <div className="flex items-center justify-between gap-2">
                                        <div className="flex items-center gap-2">
                                            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#fff1dd] text-[11px] font-semibold text-[#b46319] dark:bg-[#261509] dark:text-[#f5c07e]">
                                                DA
                                            </div>
                                            <div>
                                                <p className="font-medium">
                                                    {isArabic ? 'د. آية محمود' : 'Dr. Aya Mahmoud'}
                                                </p>
                                                <p className="text-[11px] text-[#a17a54] dark:text-[#f0cda1]">
                                                    {isArabic ? 'استشارية جلدية' : 'Consultant Dermatologist'}
                                                </p>
                                            </div>
                                        </div>
                                        <span className="rounded-full bg-[#fff6ea] px-2 py-1 text-[11px] text-[#9d6b38] dark:bg-[#1b1009] dark:text-[#f6c487]">
                                            {isArabic ? 'متوفرة اليوم' : 'Available today'}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between gap-2">
                                        <div className="flex items-center gap-2">
                                            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#fff1dd] text-[11px] font-semibold text-[#b46319] dark:bg-[#261509] dark:text-[#f5c07e]">
                                                NR
                                            </div>
                                            <div>
                                                <p className="font-medium">
                                                    {isArabic ? 'نور رعد' : 'Noor Raad'}
                                                </p>
                                                <p className="text-[11px] text-[#a17a54] dark:text-[#f0cda1]">
                                                    {isArabic ? 'ممرضة تجميلية' : 'Aesthetic Nurse'}
                                                </p>
                                            </div>
                                        </div>
                                        <span className="rounded-full bg-[#fff6ea] px-2 py-1 text-[11px] text-[#9d6b38] dark:bg-[#1b1009] dark:text-[#f6c487]">
                                            {isArabic ? 'غرفة رقم ٢' : 'Room 2'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </main>

                {/* Footer */}
                <footer className="border-t border-[#f1e0cf] bg-white/80 py-4 text-center text-[11px] text-[#8b6a47] backdrop-blur-sm dark:border-[#2a2118] dark:bg-[#050304]/90 dark:text-[#d4b797] fade-in">
                    {isArabic
                        ? `© ${year} ${clinicNameAr} – ضمن منظومة بايوتك للأمراض الجلدية.`
                        : `© ${year} ${clinicNameEn} – powered by BioTech Dermatology.`}
                </footer>
            </div>
        </>
    );
}
