import { Navigation } from "../components/navigation";
import { Hero } from "../components/editorial";
import { BookingAndContact, CareAndStudio, Footer, PatientJourney, Treatments } from "../components/home-sections";
import { clinic, preview, siteUrl } from "../config/clinic";

export default function Home() {
  const dentist = preview ? null : {
    "@context": "https://schema.org", "@type": "Dentist", name: clinic.name,
    address: clinic.address, telephone: clinic.phone, url: siteUrl,
  };

  return <>
    {dentist && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dentist).replace(/</g, "\\u003c") }} />}
    <Navigation />
    <main id="main" tabIndex={-1}>
      <Hero /><Treatments /><CareAndStudio /><PatientJourney /><BookingAndContact />
    </main>
    <Footer />
  </>;
}

