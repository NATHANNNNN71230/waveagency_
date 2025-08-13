import Hero from "./(site)/_components/Hero";
import { ServiceCard } from "./(site)/_components/ServiceCard";
import MagicBento from "@/components/bento/MagicBento";
import RollingGallery from "@/components/gallery/RollingGallery";
import { services } from "@/lib/data/services";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <section className="container py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-white">Services</h2>
        <p className="mt-2 max-w-2xl text-zinc-300">
          Des offres claires, centrées sur l’impact: design soigné, code propre, résultats mesurables.
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {services.slice(0,2).map(s => (
            <ServiceCard key={s.slug} title={s.title} description={s.summary} href={`/services/${s.slug}`} />
          ))}
        </div>
        <MagicBento />
        <div className="mt-10">
          <a href="/services" className="rounded-2xl border border-white/20 px-6 py-3 text-white/80 hover:text-white">Voir tous les services</a>
        </div>
      </section>

      <section className="container py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-white">Aperçu des réalisations</h2>
        <p className="mt-2 max-w-2xl text-zinc-300">Un avant-goût — études de cas détaillées sur demande.</p>
        <div className="mt-6"><RollingGallery /></div>
      </section>
    </main>
  );
}
