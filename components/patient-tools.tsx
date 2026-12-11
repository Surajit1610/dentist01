"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowDownRight, ArrowRight, Plus } from "lucide-react";
import Image from "next/image";
import { clinic } from "../config/clinic";
import { motionSettings } from "../config/motion";
import { treatments } from "../data/treatments";

const featured = treatments.slice(0, 4);

export function TreatmentLink({ id, children, className, label }: {
  id: string; children: React.ReactNode; className: string; label?: string;
}) {
  return <a className={className} aria-label={label} href={"#topic-" + id} onClick={() => {
    const detail = document.getElementById("topic-" + id);
    if (detail instanceof HTMLDetailsElement) detail.open = true;
  }}>{children}</a>;
}

export function TreatmentExplorer() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const reduce = useReducedMotion() || !motionSettings.enabled;
  const treatment = featured[active];

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const keys = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    const first = event.key === "Home";
    const last = event.key === "End";
    const previous = event.key === "ArrowLeft" || event.key === "ArrowUp";
    const next = first ? 0 : last ? featured.length - 1 : (index + (previous ? -1 : 1) + featured.length) % featured.length;
    setActive(next);
    tabs.current[next]?.focus();
  }

  return <div className="explorer grid12">
    <div role="tablist" aria-label="Treatment topics" aria-orientation="vertical" className="treatment-tabs">
      {featured.map((item, index) => <button key={item.id} ref={element => { tabs.current[index] = element; }}
        type="button" role="tab" id={"tab-" + item.id} aria-selected={index === active} aria-controls="treatment-panel"
        tabIndex={index === active ? 0 : -1} onClick={() => setActive(index)} onKeyDown={event => navigate(event, index)}>
        <span className="index">0{index + 1}</span><span>{item.name}</span><ArrowDownRight size={19} aria-hidden />
      </button>)}
    </div>
    <div id="treatment-panel" className="treatment-panel" role="tabpanel" tabIndex={0} aria-labelledby={"tab-" + treatment.id}>
      <div className="explorer-visual">
        <AnimatePresence initial={false}>
          <motion.div className="explorer-image" key={treatment.id} initial={{ opacity: reduce ? 1 : 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : motionSettings.crossfade, ease: motionSettings.ease }}>
            <Image src={treatment.image} alt="" fill sizes="(max-width: 750px) 90vw, 47vw" />
          </motion.div>
        </AnimatePresence>
        <span className="sr-only">{treatment.alt}</span>
      </div>
      <motion.div key={treatment.id} className="explorer-copy" initial={{ opacity: reduce ? 1 : .6, y: reduce ? 0 : 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduce ? 0 : motionSettings.quick }}>
        <div><p className="eyebrow">Treatment overview</p><h3>{treatment.name}</h3><p>{treatment.description}</p></div>
        <TreatmentLink className="text-link" id={treatment.id}>Learn more <ArrowRight size={16} aria-hidden /></TreatmentLink>
      </motion.div>
    </div>
  </div>;
}

const faqs = [
  ["How do I book a dental consultation?", "You can try the inquiry form below. It is a demonstration and cannot send an appointment request."],
  ["What happens during my first visit?", "A first consultation typically starts with a conversation about your concerns, followed by an examination when appropriate. Ask the dentist to explain what happens at each step."],
  ["What are the consultation charges?", clinic.feeInr !== undefined ? "The consultation fee is " + new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(clinic.feeInr) + "." : "The clinic has yet to publish consultation fees."],
  ["Are clear aligners available?", "The treatment explorer provides general information. The clinic’s service list is pending confirmation."],
  ["How can I discuss treatment costs?", "Ask for an estimate and what it includes before deciding on care. Costs depend on the treatment discussed during your consultation."],
  ["Can children visit the clinic?", "Appointments for children are pending confirmation. Confirm availability with the clinic before visiting."],
  ["What if I feel anxious about a dental visit?", "You can tell your dentist what makes you uncomfortable and ask how to signal for a pause during an examination."],
  ["What are the clinic opening hours?", clinic.hours ?? "Consultation hours will be published once the clinic confirms its schedule."],
] as const;

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion() || !motionSettings.enabled;
  return <div className="faq-list">{faqs.map(([question, answer], index) => {
    const expanded = open === index;
    return <div className="faq-item" key={question}>
      <h3><button type="button" id={"question-" + index} aria-expanded={expanded} aria-controls={"answer-" + index}
        onClick={() => setOpen(expanded ? null : index)}>{question}<Plus size={19} aria-hidden /></button></h3>
      <motion.div id={"answer-" + index} aria-labelledby={"question-" + index} aria-hidden={!expanded} initial={false}
        animate={{ height: expanded ? "auto" : 0, opacity: expanded ? 1 : 0 }}
        transition={{ duration: reduce ? 0 : motionSettings.quick }} className="faq-answer"><p>{answer}</p></motion.div>
    </div>;
  })}</div>;
}

type Inquiry = { name: string; phone: string; email: string; date: string; time: string; interest: string };
type Errors = Partial<Record<keyof Inquiry, string>>;

function todayInIndia() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
}

export function AppointmentForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [reviewed, setReviewed] = useState(false);
  const [dateMinimum, setDateMinimum] = useState("");
  useEffect(() => { setDateMinimum(todayInIndia()); }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const get = (key: keyof Inquiry) => String(data.get(key) ?? "").trim();
    const phone = get("phone").replace(/[\s()-]/g, "");
    const issues: Errors = {};
    if (!get("name")) issues.name = "Enter your full name.";
    if (!/^(?:\+91|91)?[6-9]\d{9}$/.test(phone)) issues.phone = "Enter a valid 10-digit Indian mobile number.";
    if (get("email") && (form.elements.namedItem("email") as HTMLInputElement).validity.typeMismatch) issues.email = "Enter a valid email address.";
    if (!get("date") || get("date") < todayInIndia()) issues.date = "Choose today or a future date.";
    if (!get("time")) issues.time = "Choose a preferred time.";
    setErrors(issues);
    const first = Object.keys(issues)[0];
    setReviewed(!first);
    if (first) (form.elements.namedItem(first) as HTMLElement).focus();
  }

  const fields = [
    { name: "name", label: "Full name", type: "text", autoComplete: "name", placeholder: "Your full name", required: true },
    { name: "phone", label: "Mobile number", type: "tel", autoComplete: "tel", placeholder: "+91", required: true },
    { name: "email", label: "Email", type: "email", autoComplete: "email", placeholder: "you@example.com", required: false },
    { name: "date", label: "Preferred date", type: "date", autoComplete: "off", placeholder: undefined, required: true },
  ] as const;

  return <form className="appointment-form" noValidate onSubmit={submit} onChange={() => { if (reviewed) setReviewed(false); }} aria-describedby="form-demo">
    <p className="eyebrow">Consultation inquiry</p>
    <p id="form-demo" className="form-note">Demo form. Your details stay on this page.</p>
    <div className="form-grid">
      {fields.map(field => <div key={field.name}>
        <label htmlFor={field.name}>{field.label}{!field.required && <small> optional</small>}</label>
        <input id={field.name} name={field.name} type={field.type} autoComplete={field.autoComplete} placeholder={field.placeholder}
          required={field.required} min={field.type === "date" ? dateMinimum || undefined : undefined} maxLength={field.type === "date" ? undefined : 100} aria-invalid={!!errors[field.name]} aria-describedby={errors[field.name] ? field.name + "-error" : undefined} />
        {errors[field.name] && <p className="field-error" id={field.name + "-error"}>{errors[field.name]}</p>}
      </div>)}
      <div><label htmlFor="time">Preferred time</label><select id="time" name="time" defaultValue="" required aria-invalid={!!errors.time} aria-describedby={errors.time ? "time-error" : undefined}>
        <option value="" disabled>Select a time</option><option>Morning</option><option>Afternoon</option><option>Evening</option></select>
        {errors.time && <p className="field-error" id="time-error">{errors.time}</p>}
      </div>
      <div><label htmlFor="interest">Treatment interest <small>optional</small></label><select id="interest" name="interest" defaultValue=""><option value="">Any or unsure</option>
        {treatments.map(treatment => <option key={treatment.id} value={treatment.id}>{treatment.name}</option>)}</select></div>
    </div>
    <button className="button" type="submit" disabled={!dateMinimum}>Review demo inquiry <ArrowRight size={17} aria-hidden /></button>
    <p className="form-status" role="status">{reviewed ? "Your details passed validation. No inquiry was sent and no appointment was made." : ""}</p>
  </form>;
}

