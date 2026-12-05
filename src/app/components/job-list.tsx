import Item from "./item";
import Title from "./section-title";

export default function Jobs() {
  let fdm = {
    ttl: "IT Operations Consultant",
    subttl: "FDM Group",
    subsubttl: "Jun. 2025 - current",
    desc: (
      <>
        <ul className="list-disc pl-5">
          <li>
            Completed intensive training under the IT Operations Practice at
            FDM, focusing on infrastructure, security, and production support
            for business-critical system
          </li>
          <li>
            Gained hands-on experience with system integration, deployment, and
            reliability engineering to ensure long-term operational success
          </li>
          <li>
            Developed skills to support infrastructure management, DevOps
            practices, and incident response in high-availability environments
            while on site with a client
          </li>
        </ul>
      </>
    ),
    link: "https://www.fdmgroup.com/us/",
    pos: "r",
  };

  let ver = {
    ttl: "Production Support Analyst",
    subttl: "Verition Fund Management (Consulted through FDM Group)",
    subsubttl: "Jul. 2025 - current",
    desc: (
      <>
        <ul className="list-disc pl-5">
          <li>
            Reconcile business data across 10+ production systems using SQL to
            diagnose root causes of recurring failures and reduce repeat issues
          </li>
          <li>
            Analyze operational and incident data to identify recurring failure
            patterns and trends
          </li>
          <li>
            Document data findings in structured written reports with clear
            recommendations for development teams to drive improvements in
            automation flow
          </li>
          <li>
            Build Python and Bash tools to extract targeted datasets and
            automate recurring analysis, improving efficiency and consistency of
            investigations
          </li>
          <li>
            Translate end-user needs into clear requirements and prioritize the
            backlog for an internal workflow platform, delivering 60+ features
            in 8 months while improving action accuracy and auditability
          </li>
          <li>
            Track recurring failure trends over time to establish baselines and
            measure whether fixes reduce repeat issues, collaborating with
            development and business teams
          </li>
          <li>
            Leverage Claude AI to accelerate data analysis, and postmortem
            drafting, with all outputs manually validated to reduce review time
          </li>
        </ul>
      </>
    ),
    link: "https://verition.com",
    pos: "c",
  };

  return (
    <div className="mb-36">
      <Title title="Relevant Work" />
      <div className="">
        <Item data={ver} />
      </div>
    </div>
  );
}
