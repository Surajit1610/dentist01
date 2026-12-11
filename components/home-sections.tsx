import { ArrowUpRight, Clock3, MapPin, MessageCircle, Phone } from "lucide-react";
import { clinic, navigation, preview } from "../config/clinic";
import { treatments } from "../data/treatments";
import { BookingLink, Photo } from "./editorial";
import { Wordmark } from "./navigation";
import { AppointmentForm, FAQ, TreatmentExplorer, TreatmentLink } from "./patient-tools";

export function Treatments() {
  return <>
    <section className="section shell" id="treatments" tabIndex={-1} aria-labelledby="treatments-title">
      <div className="section-head grid12">
        <div><p className="eyebrow">Treatment guide</p><h2 id="treatments-title">Care for every<br /><em>kind of smile.</em></h2></div>
        <p>From a routine checkup to restoring a tooth, start with an overview of the options you can discuss with a dentist.<small>Concept imagery. Clinic services are pending confirmation.</small></p>
      </div>
      <div className="feature-pair grid12">
        {[treatments[3], treatments[2]].map(treatment => <article className="feature" key={treatment.id}>
          <Photo src={treatment.image} alt={treatment.alt} />
          <div className="feature-heading"><h3>{treatment.name}</h3><TreatmentLink id={treatment.id} className="icon-button" label={"Learn more about " + treatment.name}><ArrowUpRight size={19} aria-hidden /></TreatmentLink></div>
          <p>{treatment.description}</p>
        </article>)}
      </div>
    </section>
    <section className="section lavender" aria-labelledby="explorer-title">
      <div className="shell">
        <p className="eyebrow">Explore treatments</p><h2 id="explorer-title">Understand <em>your options.</em></h2>
        <TreatmentExplorer />
        <p className="caption">Concept imagery · General information for your consultation</p>
        <div className="topic-list">
          {treatments.map(treatment => <details key={treatment.id} id={"topic-" + treatment.id}>
            <summary>{treatment.name}<ArrowUpRight size={15} aria-hidden /></summary>
            <p>{treatment.description} {treatment.discussion}</p>
          </details>)}
        </div>
      </div>
    </section>
  </>;
}

export function CareAndStudio() {
  const dentist = clinic.practitioner;
  return <>
    <section className="section shell grid12 smile-design" aria-labelledby="smile-design-title">
      <div className="smile-copy">
        <p className="eyebrow">Smile design explained</p><h2 id="smile-design-title">Every smile <em>has a story.</em></h2>
        <p>Smile design begins with a conversation about what you want to change. A dentist considers your bite, the condition of your teeth and gums, and the options that fit your goals.</p>
      </div>
      <ol className="smile-diagram" aria-label="Illustrative smile planning steps">
        <li><span>01</span><div><strong>Listen</strong><p>Talk through what you would like to change.</p></div></li>
        <li><span>02</span><div><strong>Assess</strong><p>Consider how your teeth look and work together.</p></div></li>
        <li><span>03</span><div><strong>Plan</strong><p>Discuss the options, trade-offs and next steps.</p></div></li>
      </ol>
    </section>
    <section className="section dentist-section" id="dentists" tabIndex={-1} aria-labelledby="dentist-title">
      <div className="shell grid12 split-editorial">
        <figure className="dentist-image"><Photo src={dentist?.image ?? "/images/care.jpg"} alt={dentist ? dentist.name : "Concept image of a conversation in a treatment room"} /><figcaption>{dentist ? dentist.name : "Concept photography · A consultation setting"}</figcaption></figure>
        <div className="split-copy">
          <p className="eyebrow">Our dentists</p><h2 id="dentist-title">Care you <em>can feel.</em></h2>
          {dentist ? <><h3>{dentist.name}</h3><p>{dentist.qualifications} · {dentist.specialty}</p><p>Registration {dentist.registration}</p><p>{dentist.bio}</p></> :
            <><p>A good consultation gives you time to ask questions, talk through concerns and understand your choices before deciding on care.</p><p className="caption">Dentist profiles, qualifications and registration details are pending confirmation.</p></>}
          <a className="text-link" href="#first-visit">What to expect at your first visit <ArrowUpRight size={16} aria-hidden /></a>
        </div>
      </div>
    </section>
    <section className="section shell grid12 tech-section" id="about" tabIndex={-1} aria-labelledby="tech-title">
      <div className="tech-copy"><p className="eyebrow">Dental technology</p><h2 id="tech-title">A clearer view<br /><em>of your care.</em></h2>
        <p>Dental imaging can help a dentist explain what they see and why it matters. Ask what a scan or image would add to your consultation.</p>
        <p className="caption">Studio equipment details are pending confirmation.</p>
      </div>
      <figure><Photo src="/images/scanner.jpg" className="tech-photo" alt="Concept image of a handheld digital dental scanner" /><figcaption>Concept photography</figcaption></figure>
    </section>
    <section className="comfort lavender" aria-labelledby="comfort-title">
      <div className="shell grid12">
        <div><p className="eyebrow">Patient comfort</p><h2 id="comfort-title">Designed around <em>your comfort.</em></h2></div>
        <ul>
          <li><strong>Take it one step at a time.</strong> Ask for a pause or for an explanation before an examination.</li>
          <li><strong>Say what would help.</strong> Let your dentist know if you feel anxious or need an accommodation.</li>
          <li><strong>Ask about hygiene.</strong> You can ask the care team how instruments and treatment rooms are prepared.</li>
        </ul>
      </div>
    </section>
    <section className="section shell" aria-labelledby="studio-title">
      <div className="section-head grid12">
        <div><p className="eyebrow">The studio</p><h2 id="studio-title">A calmer <em>kind of space.</em></h2></div>
        <p>Quiet colours, warm materials and daylight shape the studio concept.<small>Concept photography. Actual clinic photographs are pending.</small></p>
      </div>
      <div className="gallery grid12"><figure className="gallery-wide"><Photo src="/images/studio.jpg" className="gallery-photo" sizes="(max-width: 700px) 94vw, 87vw" alt="Architectural concept for a dental reception with a curved pale oak desk and arched windows" /><figcaption>Reception concept</figcaption></figure>
        <figure><Photo src="/images/waiting-room.jpg" className="gallery-room" alt="Concept waiting area with lavender seating and curved windows" /><figcaption>Waiting area concept</figcaption></figure>
        <figure><Photo src="/images/treatment-room.jpg" className="gallery-room" alt="Concept dental treatment room with a lavender dental chair" /><figcaption>Treatment room concept</figcaption></figure>
      </div>
    </section>
  </>;
}

const steps = [
  ["Request a consultation", "Choose a preferred date and time once the clinic’s booking service is available."],
  ["Meet your dentist", "Share what brings you in and any questions you want answered."],
  ["Discuss your options", "Review what the dentist finds and ask about available approaches."],
  ["Agree on next steps", "If appropriate, discuss a care plan, timing and expected costs."],
];

export function PatientJourney() {
  return <>
    <section className="section lavender" id="first-visit" aria-labelledby="visit-title">
      <div className="shell">
        <p className="eyebrow">Your first visit</p><h2 id="visit-title">One step <em>at a time.</em></h2>
        <p className="caption visit-caption">A typical consultation. IVORA’s visit process is pending confirmation.</p>
        <ol className="journey">
          {steps.map(([title, description], index) => <li key={title} style={{ "--step": index } as React.CSSProperties}>
            <span aria-hidden>0{index + 1}</span><h3>{title}</h3><p>{description}</p>
          </li>)}
        </ol>
      </div>
    </section>
    <section className="section shell grid12 education" aria-labelledby="education-title">
      <div><p className="eyebrow">Patient education</p><h2 id="education-title">Before your <em>checkup.</em></h2></div>
      <div><p>A checkup is an opportunity to ask about your teeth and gums, even when nothing hurts. Mention any changes you’ve noticed and bring questions you’d like to discuss.</p><a className="text-link" href="#faq">Read common questions <ArrowUpRight size={16} aria-hidden /></a></div>
    </section>
    <section className="section shell grid12 faq-section" id="faq" aria-labelledby="faq-title">
      <div><p className="eyebrow">FAQ</p><h2 id="faq-title">Good to <em>know.</em></h2></div>
      <FAQ />
    </section>
  </>;
}

export function BookingAndContact() {
  return <>
    <section className="section lavender" id="booking" tabIndex={-1} aria-labelledby="booking-title">
      <div className="shell grid12 booking-grid">
        <div><p className="eyebrow">Appointments</p><h2 id="booking-title">Your healthier smile <em>starts here.</em></h2><p>Try the consultation form and choose a time that works for you.</p></div>
        <AppointmentForm />
      </div>
    </section>
    <section className="section shell grid12 contact-grid" id="contact" tabIndex={-1} aria-labelledby="contact-title">
      <div><p className="eyebrow">Contact</p><h2 id="contact-title">Find <em>IVORA.</em></h2></div>
      <div className="contact-details">
        <dl>
          <div><dt><MapPin size={18} aria-hidden /> Address</dt><dd>{clinic.address ?? "Clinic address pending confirmation."}</dd></div>
          <div><dt><Clock3 size={18} aria-hidden /> Consultation hours</dt><dd>{clinic.hours ?? "Consultation hours pending confirmation."}</dd></div>
          <div><dt><Phone size={18} aria-hidden /> Phone</dt><dd>{clinic.phone ? <a className="contact-link" href={"tel:" + clinic.phone}>Call {clinic.phone}</a> : "Phone contact pending confirmation."}</dd></div>
          <div><dt><MessageCircle size={18} aria-hidden /> WhatsApp</dt><dd>{clinic.whatsapp ? <a className="contact-link" href={"https://wa.me/" + clinic.whatsapp}>Message the clinic</a> : "WhatsApp contact pending confirmation."}</dd></div>
        </dl>
        {clinic.directions && <a className="text-link" href={clinic.directions}>Get directions <ArrowUpRight size={16} aria-hidden /></a>}
        <p className="urgent">For an urgent dental problem, contact a local dentist or urgent-care provider directly. This website does not provide emergency care.</p>
      </div>
    </section>
  </>;
}

export function Footer() {
  return <footer className="footer">
    <div className="shell">
      <div className="footer-cta"><p className="eyebrow">IVORA Dental Studio</p><h2>Make room for<br /><em>a healthier smile.</em></h2><BookingLink /></div>
      <div className="footer-bottom">
        <Wordmark />
        <nav aria-label="Footer navigation">{navigation.slice(1).map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
        <details><summary>Privacy</summary><p>The demo form validates entries on your device. It does not transmit or store them.</p></details>
      </div>
      <div className="footer-contact"><span>{clinic.address ?? "Clinic address pending"}</span><span>{clinic.hours ?? "Consultation hours pending"}</span>{clinic.phone && <a href={"tel:" + clinic.phone}>{clinic.phone}</a>}</div>
      <p className="disclaimer">{preview && "Demonstration website. Images are conceptual. "}Educational content is general and does not replace an in-person dental assessment.</p>
    </div>
  </footer>;
}

