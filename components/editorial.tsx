import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { clinic } from "../config/clinic";

export function Photo({ src, alt, sizes = "(max-width: 700px) 100vw, 50vw", className = "", priority = false }: {
  src: string; alt: string; sizes?: string; className?: string; priority?: boolean;
}) {
  return <div className={"photo " + className}><Image src={src} alt={alt} fill sizes={sizes} preload={priority} /></div>;
}

export function BookingLink({ children = "Book a consultation" }: { children?: React.ReactNode }) {
  return <a className="button" href="#booking">{children}<ArrowUpRight aria-hidden size={18} /></a>;
}

export function Hero() {
  return <>
    <section className="hero shell grid12" id="home" tabIndex={-1} aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow hero-kicker"><span /> {clinic.locality ? "Dental studio · " + clinic.locality : "A dental studio for every smile"}</p>
        <h1 id="hero-title"><span className="hero-line"><span>Healthy smiles.</span></span><span className="hero-line"><em>Confident lives.</em></span></h1>
        <p className="hero-description">Thoughtful dental care, modern treatment options and a comfortable experience designed around you.</p>
        <div className="hero-actions"><BookingLink /><a className="text-link" href="#treatments">Explore treatments <ArrowDown aria-hidden size={16} /></a></div>
      </div>
      <figure className="hero-portrait">
        <div className="hero-arch"><Photo src="/images/hero.jpg" alt="Concept portrait of a woman smiling in soft daylight" priority /></div>
        <figcaption>Concept photography</figcaption>
      </figure>
    </section>
    <div className="shell">
      <dl className="hero-details">
        <div><dt>Care</dt><dd>{clinic.specialties ?? "Explore dental care options"}</dd></div>
        <div><dt>Consultations</dt><dd>{clinic.hours ?? "Hours to be announced"}</dd></div>
        <div><dt>Location</dt><dd>{clinic.locality ?? "Clinic location to be announced"}</dd></div>
      </dl>
    </div>
  </>;
}


