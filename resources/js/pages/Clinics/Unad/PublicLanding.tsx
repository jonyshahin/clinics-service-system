import { Head } from '@inertiajs/react';
import { useState } from 'react';

export default function UnadClinicPublicLanding() {
    const [locale, setLocale] = useState<'en' | 'ar'>('ar'); // Default to Arabic since it's a clinic
    const isArabic = locale === 'ar';
    const year = new Date().getFullYear();

    const clinicNameEn = 'Dr. Unad Clinic';
    const clinicNameAr = 'عيادة الدكتور عناد';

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
                    .fade-in { animation: fadeIn 0.9s ease-out forwards; }
                    .fade-in-slow { animation: fadeIn 1.4s ease-out forwards; }
                `}
                </style>
                <title>
                    {isArabic ? 'عيادة الدكتور عناد – جلدية وتجميل' : 'Dr. Unad Clinic – Dermatology & Aesthetics'}
                </title>

                <meta
                    name="description"
                    content={
                        isArabic
                            ? 'عيادة الدكتور عناد تقدم خدمات جلدية وتجميلية حديثة في أربيل مع نتائج طبيعية.'
                            : 'Dr. Unad Clinic offers modern dermatology and aesthetic care in Erbil with natural results.'
                    }
                />

                <meta
                    name="keywords"
                    content={
                        isArabic
                            ? 'عيادة عناد, جلدية أربيل, تجميل أربيل, علاج حب الشباب, تصبغات'
                            : 'Unad Clinic, dermatology Erbil, aesthetic clinic, skin care, acne treatment'
                    }
                />

                <meta name="robots" content="index, follow" />
                <link rel="canonical" href="https://your-domain.com/unad" />

                {/* OpenGraph */}
                <meta
                    property="og:title"
                    content={
                        isArabic
                            ? 'عيادة الدكتور عناد – جلدية وتجميل'
                            : 'Dr. Unad Clinic – Dermatology & Aesthetic Care'
                    }
                />
                <meta
                    property="og:description"
                    content={
                        isArabic
                            ? 'أفضل خدمات الجلدية والتجميل في أربيل.'
                            : 'Leading dermatology & aesthetics clinic in Erbil.'
                    }
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://your-domain.com/unad" />
                <meta property="og:image" content="/images/unad-cover.jpg" />

                {/* Twitter */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={isArabic ? 'عيادة الدكتور عناد' : 'Dr. Unad Clinic'} />
                <meta
                    name="twitter:description"
                    content={
                        isArabic
                            ? 'رعاية جلدية وتجميلية حديثة في أربيل.'
                            : 'Modern dermatology & aesthetic care in Erbil.'
                    }
                />
                <meta name="twitter:image" content="/images/unad-cover.jpg" />

                {/* JSON-LD Schema */}
                <script type="application/ld+json">
                    {JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'MedicalClinic',
                        name: isArabic ? 'عيادة الدكتور عناد' : 'Dr. Unad Clinic',
                        image: '/images/unad-cover.jpg',
                        url: 'https://clinics-service-system-dev-dzcp7n.laravel.cloud/unad',
                        address: {
                            '@type': 'PostalAddress',
                            addressLocality: isArabic ? 'أربيل' : 'Erbil',
                            addressCountry: 'IQ',
                        },
                        medicalSpecialty: ['Dermatology', 'CosmeticSurgery'],
                        description: isArabic
                            ? 'عيادة متخصصة تقدم خدمات جلدية وتجميلية حديثة.'
                            : 'A specialized clinic offering modern dermatology and aesthetic services.',
                    })}
                </script>
            </Head>

            <div
                className="flex min-h-screen flex-col bg-[#fffaf6] text-[#2e2218] dark:bg-[#050304] dark:text-[#f9f5ee]"
                dir={isArabic ? 'rtl' : 'ltr'}
            >
                {/* NAVBAR */}
                <header className="sticky top-0 z-20 border-b border-[#f1e0cf]/80 bg-white/90 backdrop-blur-md dark:border-[#241a13] dark:bg-[#050304]/90">
                    <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 lg:px-6">
                        {/* Logo */}
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#fbe3c4] text-sm font-semibold text-[#a55514] dark:bg-[#231208] dark:text-[#ffc887]">
                                UA
                            </div>
                            <div>
                                <p className="text-sm font-semibold tracking-tight">
                                    {isArabic ? clinicNameAr : clinicNameEn}
                                </p>
                                <p className="text-[11px] text-[#8a6c4d] dark:text-[#e3c6a2]">
                                    {isArabic
                                        ? 'جلدية وتجميل – أربيل'
                                        : 'Dermatology & Aesthetics – Erbil'}
                                </p>
                            </div>
                        </div>

                        {/* Language Toggle Only */}
                        <div className="flex items-center gap-1 text-xs font-medium">
                            <button
                                type="button"
                                onClick={() => setLocale('en')}
                                className={`rounded-full px-2.5 py-1 uppercase tracking-[0.16em] transition ${
                                    !isArabic
                                        ? 'bg-[#d87b16] text-white shadow-sm'
                                        : 'bg-transparent text-[#7a5c3e] hover:text-[#d87b16] dark:text-[#f7e2c3]'
                                }`}
                            >
                                EN
                            </button>
                            <button
                                type="button"
                                onClick={() => setLocale('ar')}
                                className={`rounded-full px-2.5 py-1 tracking-[0.16em] transition ${
                                    isArabic
                                        ? 'bg-[#d87b16] text-white shadow-sm'
                                        : 'bg-transparent text-[#7a5c3e] hover:text-[#d87b16] dark:text-[#f7e2c3]'
                                }`}
                            >
                                عـ
                            </button>
                        </div>
                    </div>
                </header>

                {/* HERO */}
                <section className="relative overflow-hidden border-b border-[#f1e0cf]/70 bg-gradient-to-b from-[#fff5eb] to-[#fffaf6] px-4 py-12 lg:px-6 lg:py-20 dark:from-[#090504] dark:to-[#050304]">
                    <div className="pointer-events-none absolute inset-0 -z-10">
                        <div className="absolute -left-10 top-0 h-44 w-44 rounded-full bg-[#ffe4c1]/60 blur-3xl" />
                        <div className="absolute bottom-[-3rem] right-[-3rem] h-60 w-60 rounded-full bg-[#fbd8b3]/60 blur-3xl" />
                    </div>

                    <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 lg:flex-row">
                        {/* Text */}
                        <div className="flex-1 fade-in">
                            <div className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[#b36b26] shadow-sm">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#d87b16]" />
                                {isArabic
                                    ? 'خبرة — موثوقية — نتائج طبيعية'
                                    : 'Expertise — Trust — Natural Results'}
                            </div>

                            <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl fade-in-slow">
                                {isArabic
                                    ? 'عيادة الدكتور عناد – رعاية جلدية موثوقة'
                                    : 'Dr. Unad Clinic – Trusted Dermatology Care'}
                            </h1>

                            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#6f5637] dark:text-[#e5cfb7]">
                                {isArabic
                                    ? 'عيادة متخصصة في الأمراض الجلدية والتجميل غير الجراحي، تقدم خدمات تشخيص وعلاج للبشرة باستخدام بروتوكولات آمنة وتقنيات حديثة.'
                                    : 'A specialized dermatology and aesthetic clinic offering expert diagnostic and cosmetic care using safe, modern techniques.'}
                            </p>
                        </div>

                        {/* Image Placeholder */}
                        <div className="flex-1 fade-in-slow">
                            <div className="mx-auto max-w-md rounded-3xl border border-[#f1e0cf] bg-white/95 p-5 shadow-xl dark:border-[#2b1d14] dark:bg-[#070304]/95">
                                <div className="aspect-[4/3] w-full rounded-2xl bg-[#fff1e2] dark:bg-[#1b0f08] flex items-center justify-center text-xs text-[#b36b26] dark:text-[#ffcd99]">
                                    {isArabic ? 'صورة العيادة — مكان مخصص' : 'Clinic Image Placeholder'}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* SERVICES */}
                <section className="bg-[#fffdf9] px-4 py-12 lg:px-6 lg:py-16 dark:bg-[#050304]">
                    <div className="mx-auto max-w-6xl">
                        <h2 className="text-center text-xl font-semibold tracking-tight sm:text-2xl">
                            {isArabic ? 'الخدمات الرئيسية' : 'Core Services'}
                        </h2>

                        <div className="mt-8 grid gap-6 md:grid-cols-3 text-xs">
                            <div className="rounded-3xl border border-[#f1e0cf] bg-white p-5 shadow-sm dark:border-[#2e2218] dark:bg-[#080405]">
                                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#b36b26]">
                                    {isArabic ? 'الاستشارات الجلدية' : 'Dermatology Consults'}
                                </p>
                                <p className="mt-2 text-[#75553a] dark:text-[#e5d1bc]">
                                    {isArabic
                                        ? 'تشخيص دقيق لمشكلات الجلد مثل الحبوب، الحساسية، الأمراض المزمنة.'
                                        : 'Accurate diagnosis of skin conditions such as acne, allergies, and chronic issues.'}
                                </p>
                            </div>

                            <div className="rounded-3xl border border-[#f1e0cf] bg-white p-5 shadow-sm dark:border-[#2e2218] dark:bg-[#080405]">
                                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#b36b26]">
                                    {isArabic ? 'التجميل غير الجراحي' : 'Aesthetic Treatments'}
                                </p>
                                <p className="mt-2 text-[#75553a] dark:text-[#e5d1bc]">
                                    {isArabic
                                        ? 'علاجات تحسين البشرة باستخدام بروتوكولات آمنة وخبرة طبية.'
                                        : 'Skin-enhancing aesthetic procedures performed with medical precision.'}
                                </p>
                            </div>

                            <div className="rounded-3xl border border-[#f1e0cf] bg-white p-5 shadow-sm dark:border-[#2e2218] dark:bg-[#080405]">
                                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#b36b26]">
                                    {isArabic ? 'العلاجات المتقدمة' : 'Advanced Therapies'}
                                </p>
                                <p className="mt-2 text-[#75553a] dark:text-[#e5d1bc]">
                                    {isArabic
                                        ? 'برامج علاجية للبشرة، التفتيح، إزالة آثار الحبوب وغيرها.'
                                        : 'Therapy programs for skin correction, lightening, acne scar reduction, and more.'}
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* DOCTOR SECTION */}
                <section className="border-t border-[#f3e2d0] bg-white px-4 py-12 lg:px-6 lg:py-16 dark:border-[#241a13] dark:bg-[#050304]">
                    <div className="mx-auto max-w-6xl">
                        <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
                            {isArabic ? 'عن الدكتور عناد' : 'About Dr. Unad'}
                        </h2>

                        <div className="mt-6 flex flex-col gap-6 lg:flex-row">
                            {/* Doctor Photo Placeholder */}
                            <div className="flex-1 max-w-sm">
                                <div className="aspect-[4/4] rounded-3xl bg-[#fff1e2] dark:bg-[#1b0f08] flex items-center justify-center text-xs text-[#b36b26] dark:text-[#ffcd99]">
                                    {isArabic ? 'صورة الطبيب — مكان مخصص' : 'Doctor Photo Placeholder'}
                                </div>
                            </div>

                            {/* Bio */}
                            <div className="flex-1 text-xs text-[#75553a] dark:text-[#e5d1bc]">
                                <p>
                                    {isArabic
                                        ? 'الدكتور عناد متخصص في الأمراض الجلدية والتجميل بخبرة واسعة في تشخيص وعلاج مشكلات البشرة المعقدة، مع اهتمام خاص بتقديم نتائج طبيعية وآمنة.'
                                        : 'Dr. Unad is a dermatologist and aesthetic specialist with extensive experience diagnosing and treating complex skin conditions, with a focus on safe, natural results.'}
                                </p>

                                <ul className="mt-4 space-y-1.5 text-[11px] text-[#8b6a47] dark:text-[#e3c5a3]">
                                    <li>• {isArabic ? 'خبرة سريرية طويلة.' : 'Long clinical experience.'}</li>
                                    <li>
                                        •{' '}
                                        {isArabic
                                            ? 'حِرص على استخدام بروتوكولات علاجية حديثة.'
                                            : 'Applies modern treatment protocols.'}
                                    </li>
                                    <li>
                                        •{' '}
                                        {isArabic
                                            ? 'متابعة دورية للنتائج لضمان أفضل مستوى من الرعاية.'
                                            : 'Monitors results closely for optimal care.'}
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* TESTIMONIALS */}
                <section className="bg-[#fffaf6] px-4 py-12 lg:px-6 lg:py-16 dark:bg-[#050304]">
                    <div className="mx-auto max-w-6xl">
                        <h2 className="text-xl font-semibold tracking-tight sm:text-2xl text-center">
                            {isArabic ? 'آراء المرضى' : 'Patient Feedback'}
                        </h2>

                        <div className="mt-8 grid gap-4 md:grid-cols-2 text-xs">
                            <div className="rounded-3xl border border-[#f1e0cf] bg-white p-4 shadow-sm dark:border-[#2e2218] dark:bg-[#080405]">
                                <p className="text-[11px] text-[#a17a54] dark:text-[#f0cda1]">
                                    {isArabic ? 'سارة م.' : 'Sarah M.'}
                                </p>
                                <p className="mt-1 text-[#75553a] dark:text-[#e5d1bc]">
                                    {isArabic
                                        ? 'عيادة مرتبة وتعامل محترم. لاحظت نتائج ممتازة بعد المتابعة.'
                                        : 'Clean clinic and respectful staff. I noticed great improvement after the treatment.'}
                                </p>
                            </div>

                            <div className="rounded-3xl border border-[#f1e0cf] bg-white p-4 shadow-sm dark:border-[#2e2218] dark:bg-[#080405]">
                                <p className="text-[11px] text-[#a17a54] dark:text-[#f0cda1]">
                                    {isArabic ? 'أحمد ن.' : 'Ahmed N.'}
                                </p>
                                <p className="mt-1 text-[#75553a] dark:text-[#e5d1bc]">
                                    {isArabic
                                        ? 'شرح واضح وتشخيص دقيق. العلاجات فعالة جداً.'
                                        : 'Clear explanation and accurate diagnosis. Treatments are very effective.'}
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CONTACT & LOCATION */}
                <section className="border-t border-[#f1e0cf] bg-white px-4 py-12 lg:px-6 lg:py-16 dark:border-[#241a13] dark:bg-[#050304]">
                    <div className="mx-auto max-w-6xl text-xs">
                        <h2 className="text-lg font-semibold tracking-tight sm:text-xl">
                            {isArabic ? 'العنوان ووسائل التواصل' : 'Location & Contact'}
                        </h2>

                        <p className="mt-4 text-[#75553a] dark:text-[#e5d1bc]">
                            {isArabic ? 'أربيل، العراق – عنوان تجريبي.' : 'Erbil, Iraq – Demo Address.'}
                        </p>
                        <p className="text-[#75553a] dark:text-[#e5d1bc]">
                            {isArabic ? 'الهاتف:' : 'Phone:'} +964 750 000 0000
                        </p>
                        <p className="text-[#75553a] dark:text-[#e5d1bc]">
                            {isArabic ? 'البريد الإلكتروني:' : 'Email:'} info@unadclinic.com
                        </p>

                        <div className="mt-6 h-48 w-full rounded-3xl bg-[#fff1e2] dark:bg-[#1b0f08] flex items-center justify-center text-[#a17a54] dark:text-[#f0cda1]">
                            {isArabic ? 'مكان مخصص لخريطة الموقع' : 'Map Placeholder'}
                        </div>
                    </div>
                </section>

                {/* FOOTER */}
                <footer className="border-t border-[#f1e0cf] bg-white/90 py-4 text-center text-[11px] text-[#8b6a47] backdrop-blur-sm dark:border-[#241a13] dark:bg-[#050304]/90 dark:text-[#d4b797]">
                    {isArabic
                        ? `© ${year} ${clinicNameAr} – جميع الحقوق محفوظة.`
                        : `© ${year} ${clinicNameEn} – All rights reserved.`}
                </footer>
            </div>
        </>
    );
}
