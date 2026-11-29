export interface Role {
  title: string;
  company: string;
  note?: string;
  period: string;
}

export interface Employer {
  company: string;
  roles: Role[];
}

export const employers: Employer[] = [
  {
    company: "PaySwitch Company Limited",
    roles: [
      { title: "Assistant Product Manager", company: "PaySwitch Company Limited", period: "Oct 2026 – Present" },
      { title: "Product Designer", company: "PaySwitch Company Limited", period: "Oct 2022 – Present" },
      { title: "Junior Front-End Web Developer", company: "PaySwitch Company Limited", period: "May 2022 – Jan 2023" },
    ],
  },
];

export const freelanceRoles: Role[] = [
  { title: "Product Manager", company: "SLINT Tech.", note: "Freelance", period: "Apr 2025 – Sep 2026" },
  { title: "Product Manager", company: "Cleva", note: "Freelance", period: "Jul 2023 – Dec 2025" },
  { title: "User Interface Designer", company: "Tiqniat", note: "Internship", period: "Nov 2021 – Apr 2022" },
  { title: "Creative Designer", company: "iSel Media Ltd", note: "Internship", period: "Oct 2021 – Mar 2022" },
  { title: "WordPress Developer", company: "Spesuna", period: "Aug 2020 – Oct 2021" },
];
