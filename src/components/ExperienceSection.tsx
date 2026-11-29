import SectionHeading from "./SectionHeading";
import { employers, freelanceRoles } from "@/data/experience";

function RoleLine({
  title,
  subtitle,
  period,
  indent = false,
  isH4 = false,
}: {
  title: string;
  subtitle?: string;
  period: string;
  indent?: boolean;
  isH4?: boolean;
}) {
  const TitleTag = isH4 ? "h4" : "h3";
  return (
    <div
      className={`flex justify-between gap-3 py-2 border-b border-dotted border-rule ${indent ? "pl-2.5" : ""}`}
    >
      <div>
        <TitleTag className={`${isH4 ? "text-xs font-normal" : "text-[13px] font-[550]"} m-0`}>
          {title}
        </TitleTag>
        {subtitle && <p className="text-xs text-quiet">{subtitle}</p>}
      </div>
      <span className="text-xs text-quiet text-right shrink-0">{period}</span>
    </div>
  );
}

export default function ExperienceSection() {
  return (
    <section id="experience">
      <SectionHeading>Experience</SectionHeading>
      <div>
        {employers.map((emp) => (
          <div key={emp.company} role="group" aria-labelledby={emp.company.replace(/\s+/g, "-").toLowerCase()}>
            <h3
              id={emp.company.replace(/\s+/g, "-").toLowerCase()}
              className="text-[13px] font-[650] pt-2"
            >
              {emp.company}
            </h3>
            {emp.roles.map((role) => (
              <RoleLine
                key={role.title + role.period}
                title={role.title}
                period={role.period}
                indent
                isH4
              />
            ))}
          </div>
        ))}
        {freelanceRoles.map((role) => (
          <RoleLine
            key={role.title + role.company}
            title={role.title}
            subtitle={`${role.company}${role.note ? ` · ${role.note}` : ""}`}
            period={role.period}
          />
        ))}
      </div>
    </section>
  );
}
