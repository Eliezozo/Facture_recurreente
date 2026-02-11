import { Head, Link, usePage } from '@inertiajs/react';
import { dashboard, login, register } from '@/routes';
import type { SharedData } from '@/types';

export default function Welcome({
    canRegister = true,
}: {
    canRegister?: boolean;
}) {
    const { auth } = usePage<SharedData>().props;

    return (
        <>
            <Head title="Welcome">
                <link rel="preconnect" href="https://fonts.bunny.net" />
                <link
                    href="https://fonts.bunny.net/css?family=instrument-sans:400,500,600"
                    rel="stylesheet"
                />
            </Head>
            <div className="flex flex-col items-center mb-8 bg-[#FDFDFC] p-2 text-[#1b1b18] lg:justify-center lg:p-8 dark:bg-[#0a0a0a] fixed top-0 z-50 w-full shadow-red-500/50 border-b-4 border-red-500">
                <header className="mb-2 w-full max-w-[335px] text-sm not-has-[nav]:hidden lg:max-w-4xl ">
                    <nav className="flex items-center justify-end gap-4">
                        {auth.user ? (
                            <Link
                                href={dashboard()}
                                className="inline-block font-bold rounded-sm border border-[#19140035] px-5 py-1.5 text-sm leading-normal text-[#1b1b18] hover:border-[#1915014a] dark:border-[#3E3E3A] dark:text-[#EDEDEC] dark:hover:border-[#62605b]"
                            >
                                Dashboard
                            </Link>
                        ) : (
                            <>
                                <Link
                                    href={login()}
                                    className="inline-block font-bold rounded-sm border border-transparent px-5 py-1.5 text-sm leading-normal text-[#1b1b18] hover:border-[#19140035] dark:text-[#EDEDEC] dark:hover:border-[#3E3E3A]"
                                >
                                    Log in
                                </Link>
                                {canRegister && (
                                    <Link
                                        href={register()}
                                        className="inline-block font-bold rounded-sm border border-[#19140035] px-5 py-1.5 text-sm leading-normal text-[#1b1b18] hover:border-[#1915014a] dark:border-[#3E3E3A] dark:text-[#EDEDEC] dark:hover:border-red-600"
                                    >
                                        Register
                                    </Link>
                                )}
                            </>
                        )}
                    </nav>
                </header>
            </div>

            <div className="relative min-h-screen bg-black text-white overflow-hidden">
                {/* LE BACKGROUND : Mur d'affiches avec opacité et dégradé */}
                <div className="absolute inset-0 z-0">
                    {/* L'image de fond (Mur de posters) */}
                    <div
                        className="absolute inset-0 bg-cover bg-center opacity-30"
                        style={{
                            backgroundImage: `url('https://images.unsplash.com/photo-1514306191717-452ec28c7814?q=80&w=2070&auto=format&fit=crop')`,                            // Note : C'est une image d'exemple style Netflix. Tu peux la remplacer par ton propre fichier dans /public
                        }}
                    ></div>

                    {/* Le dégradé radial et linéaire pour assombrir les bords (Vignette) */}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/70"></div>
                </div>
                <main className="relative z-10 flex flex-col items-center justify-center text-center px-4 pt-32 pb-20">
                    <h1 className="text-4xl md:text-6xl font-black max-w-4xl mb-6">
                        Gérez vos factures sans limites et en toute simplicité.
                    </h1>
                    <h2 className="text-xl md:text-2xl mb-8">
                        Prêt à automatiser vos revenus ? Saisissez votre adresse e-mail pour commencer.
                    </h2>

                    <div className="flex flex-col md:flex-row gap-2 w-full max-w-2xl">
                        <Link
                            href={register()}
                            className="flex items-center justify-center bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded text-2xl font-bold transition group w-full md:w-auto"
                        >
                            Commencer
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-6 h-6 ml-2 group-hover:translate-x-1 transition-transform">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                            </svg>
                        </Link>
                    </div>

                    <p className="mt-8 text-gray-400">
                        Seulement 5 000 FCFA par mois. Annulez à tout moment.
                    </p>
                </main>

                {/* Section des prix (Cards style Netflix) */}
                <section className="relative z-10 bg-black py-20 border-t-8 border-gray-800">
                    <div className="max-w-6xl mx-auto px-6">
                        <h3 className="text-3xl font-bold mb-10 text-center">Choisissez le forfait qui vous convient</h3>
                        <div className="grid md:grid-cols-2 gap-8">
                            {/* Carte Mensuelle */}
                            <div className="bg-zinc-900 p-8 rounded-lg border border-zinc-700 hover:scale-105 transition-transform">
                                <h4 className="text-2xl font-bold mb-2">Mensuel</h4>
                                <p className="text-gray-400 mb-6">Idéal pour tester nos services.</p>
                                <div className="text-4xl font-black mb-6">5 000 FCFA <span className="text-lg font-normal text-gray-500">/mois</span></div>
                                <ul className="space-y-3 mb-8 text-gray-300">
                                    <li>✓ Factures illimitées</li>
                                    <li>✓ Envoi par email</li>
                                    <li>✓ Support 24/7</li>
                                </ul>
                            </div>

                            {/* Carte Annuelle */}
                            <div className="bg-zinc-900 p-8 rounded-lg border-2 border-red-600 relative overflow-hidden">
                                <div className="absolute top-0 right-0 bg-red-600 text-white text-xs font-bold px-3 py-1">ÉCONOMIQUE</div>
                                <h4 className="text-2xl font-bold mb-2">Annuel</h4>
                                <p className="text-gray-400 mb-6">Payez pour l'année et économisez.</p>
                                <div className="text-4xl font-black mb-6">50 000 FCFA <span className="text-lg font-normal text-gray-500">/an</span></div>
                                <ul className="space-y-3 mb-8 text-gray-300">
                                    <li>✓ Tout ce qui est dans le mensuel</li>
                                    <li>✓ 2 mois offerts</li>
                                    <li>✓ Priorité sur les mises à jour</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </>
    );
}
