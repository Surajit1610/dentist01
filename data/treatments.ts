export type Treatment = { id: string; name: string; image: string; alt: string; description: string; discussion: string };

export const treatments: Treatment[] = [
  { id: "aligners", name: "Clear aligners", image: "/images/aligners.jpg", alt: "Clear aligner on lavender fabric", description: "Removable trays that gradually move teeth. An assessment helps determine whether aligners suit your bite and daily routine.", discussion: "Ask how the trays are worn, how progress is checked, and what retention involves." },
  { id: "implants", name: "Dental implants", image: "/images/implants.jpg", alt: "Demonstration model of a dental implant", description: "An implant can support a replacement tooth. Planning takes into account your oral health, bone and the options available to you.", discussion: "Ask about alternatives, the stages of care, and how to maintain a replacement tooth." },
  { id: "cosmetic", name: "Cosmetic dentistry", image: "/images/cosmetic.jpg", alt: "Concept portrait showing a natural smile", description: "Discuss changes to tooth colour, shape or appearance and how each option fits with your oral health.", discussion: "Ask what each option involves, how much tooth structure it affects, and what maintenance to expect." },
  { id: "general", name: "General dentistry", image: "/images/general.jpg", alt: "Dental examination instruments in a concept photograph", description: "Checkups can help you understand the health of your teeth and gums, raise concerns, and plan routine care.", discussion: "Bring any questions about sensitivity, cleaning, fillings or changes you’ve noticed." },
  { id: "root-canal", name: "Root canal treatment", image: "", alt: "", description: "Treatment that aims to preserve a tooth when the tissue inside it is damaged or infected.", discussion: "Ask how the tooth may be restored afterwards." },
  { id: "whitening", name: "Teeth whitening", image: "", alt: "", description: "An option for changing the shade of natural teeth after a dental assessment.", discussion: "Discuss sensitivity and how existing restorations might affect the result." },
  { id: "children", name: "Children’s dentistry", image: "", alt: "", description: "Age-appropriate checkups and guidance for children and their caregivers.", discussion: "Ask how to prepare for your child’s first visit." },
  { id: "crowns", name: "Crowns and bridges", image: "", alt: "", description: "Restorations that cover damaged teeth or replace missing teeth.", discussion: "Ask what care and maintenance each option requires." },
  { id: "gums", name: "Gum care", image: "", alt: "", description: "Assessment and care for the tissues that support your teeth.", discussion: "Bring up bleeding, tenderness or other changes you have noticed." },
];

