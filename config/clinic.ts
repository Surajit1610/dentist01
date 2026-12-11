type Clinic = {
  name: string;
  address?: string;
  locality?: string;
  phone?: string;
  whatsapp?: string;
  directions?: string;
  hours?: string;
  feeInr?: number;
  specialties?: string;
  practitioner?: { name: string; qualifications: string; registration: string; specialty: string; bio: string; image: string };
};

export const clinic: Clinic = { name: "IVORA Dental Studio" };
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
export const preview = !clinic.address || !clinic.practitioner;

export const navigation = [
  ["Home", "#home"], ["Treatments", "#treatments"], ["Our Dentists", "#dentists"],
  ["About", "#about"], ["Contact", "#contact"],
] as const;

