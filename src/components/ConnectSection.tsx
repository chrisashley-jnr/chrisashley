import SectionHeading from "./SectionHeading";

const links = [
  { label: "Email", href: "mailto:chrisashley1061@gmail.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/chrisashleyjnr" },
  { label: "Behance", href: "https://www.behance.net/chrisashley1" },
  { label: "Medium", href: "https://medium.com/@chrisashley1061" },
  { label: "Schedule a call", href: "https://calendly.com/chrisashley1061-1/a-call-with-chris" },
];

export default function ConnectSection() {
  return (
    <section id="contact">
      <SectionHeading>Connect</SectionHeading>
      <div className="flex flex-wrap gap-2 gap-x-3.5">
        {links.map((l) => (
          <a key={l.label} href={l.href} className="text-inherit">
            {l.label}
          </a>
        ))}
      </div>
    </section>
  );
}
