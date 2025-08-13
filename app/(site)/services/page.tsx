import type { Metadata } from "next";
import { services } from "@/lib/data/services";
import { ServiceCard } from "../_components/ServiceCard";
export const metadata: Metadata = {
  title: "Services • Wave Agency",
  description: "Création de sites vitrine & e-commerce, identité & print, marketing/social, événementiel & média.",
};
export default function ServicesPage() {
  return (
    <main className="container py-16">
      <h1 className="text-3xl md:text-4xl font-bold text-white">Services</h1>
      <p className="mt-3 max-w-2xl text-zinc-300">Des offres claires, centrées sur l’impact: design soigné, code propre, résultats mesurables.</p>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {services.map(s => (
          <ServiceCard key={s.slug} title={s.title} description={s.summary} href={`/services/${s.slug}`} />
        ))}
      </div>
      <div className="mt-10">
        <a href="/contact" onClick={() => (window as any).plausible?.("CTA_DemandeDevis")}
          className="rounded-2xl bg-white/10 px-6 py-3 text-white hover:bg-white/20">
          Demander un devis
        </a>
      </div>
    </main>
  );
}
