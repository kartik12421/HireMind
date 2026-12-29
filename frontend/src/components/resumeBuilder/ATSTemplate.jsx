function ATSTemplate({ data }) {
  const {
    name,
    email,
    phone,
    location,
    linkedin,
    github,
    summary,
    skills,
    experience,
    projects,
    education,
  } = data;

  const skillList = skills
    ? skills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  const halfList = Math.ceil(skillList.length / 2);

  const skillsCol1 = skillList.slice(0, halfList);
  const skillsCol2 = skillList.slice(halfList);

  const renderDesc = (text) => {
    if (!text) return null;

    const lines = text
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);

    return (
      <ul className="mt-1 ml-1 list-disc p-0">
        {lines.map((line, i) => (
          <li key={i} className="mb-px text-[11px] leading-[1.6] text-black">
            {line.replace(/^[-*]\s/, "")}
          </li>
        ))}
      </ul>
    );
  };
  return (
    // header
    <div
      className="box-border w-[210mm] min-h-[295mm] bg-white px-[10mm] py-[15mm] text-black"
      style={{ fontFamily: "'Times New Roman', Times, serif" }}
    >
      <div className="mb-2.5 border-b-2 border-black pb-2.5 text-center">
        <h2 className="m-0 mb-1.75 text-[20px] font-bold uppercase tracking-[0.08em]">
          {name || "YOUR NAME"}
        </h2>
        <div className="flex flex-wrap justify-center text-[10.5px] text-black">
          {[email, phone, location, linkedin, github]
            .filter(Boolean)
            .map((item, index, items) => (
              <span key={`${item}-${index}`} className="whitespace-nowrap">
                {item}
                {index < items.length - 1 && (
                  <span className="mx-1.75 text-black"> | </span>
                )}
              </span>
            ))}
        </div>
      </div>

      {/* summary */}
      {summary && (
        <section className="mb-3.25">
          <h2 className="mt-0 mb-2.25 border-b-[1.5px] border-black pb-0.75 text-[10.5px] font-bold uppercase tracking-[0.14em] text-black">
            Professional Summary
          </h2>

          <p className="m-0 text-[11px] leading-[1.65] text-black">{summary}</p>
        </section>
      )}

      {/* skills */}
      {skillList.length > 0 && (
        <section className="mb-3.25">
          <h2 className="mt-0 mb-2.25 border-b-[1.5px] border-black pb-0.75 text-[10.5px] font-bold uppercase tracking-[0.14em] text-black">
            Technical Skills
          </h2>

          <div className="grid grid-cols-2 gap-y-0.5 gap-x-5">
            <ul className="m-0 list-disc pl-4">
              {skillsCol1.map((skill, i) => (
                <li
                  key={i}
                  className="text-[11px] leading-[1.7] text-black capitalize"
                >
                  {skill}
                </li>
              ))}
            </ul>
            <ul className="m-0 list-disc pl-4">
              {skillsCol2.map((skill, i) => (
                <li
                  key={i}
                  className="text-[11px] leading-[1.7] text-black capitalize"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* experience */}
      {experience.length > 0 && (
        <section className="mb-3.25">
          <h2 className="mt-0 mb-2.25 border-b-[1.5px] border-black pb-0.75 text-[10.5px] font-bold uppercase tracking-[0.14em] text-black">
            Work Experience
          </h2>

          {experience.map((exp, i) => (
            <div
              key={i}
              className="mb-2.75 break-inside-avoid print:break-inside-avoid"
            >
              <div className="flex items-baseline justify-between">
                <span className="text-[12px] font-bold text-black">
                  {exp.role}
                </span>
                <span className="ml-2 whitespace-nowrap text-[10.5px] text-black">
                  {exp.duration}
                </span>
              </div>

              <div className="mb-0.5 text-[12px] itlic text-black">
                {exp.company}
              </div>

              {renderDesc(exp.description)}
            </div>
          ))}
        </section>
      )}

      {/* projects */}
      {projects.length > 0 && (
        <section className="mb-3.25">
          <h2 className="mt-0 mb-2.25 border-b-[1.5px] border-black pb-0.75 text-[10.5px] font-bold uppercase tracking-[0.14em] text-black">
            Projects
          </h2>

          {projects.map((proj, i) => (
            <div
              key={i}
              className="mb-2.75 break-inside-avoid print:break-inside-avoid"
            >
              <div className="flex items-baseline justify-between">
                <span className="text-[12px] font-bold text-black">
                  {proj.name}
                </span>
                {proj.github && (
                  <span className="ml-2 whitespace-nowrap text-[10.5px] text-black">
                    {proj.github}
                  </span>
                )}
              </div>

              {proj.techStack && (
                <div className="mb-0.5 text-[12px] itlic text-black">
                  <span className="font-bold">Tech Stack: </span>
                  {proj.techStack}
                </div>
              )}

              {renderDesc(proj.description)}
            </div>
          ))}
        </section>
      )}

      {/* education */}
      {education.length > 0 && (
        <section className="mb-3.25">
          <h2 className="mt-0 mb-2.25 border-b-[1.5px] border-black pb-0.75 text-[10.5px] font-bold uppercase tracking-[0.14em] text-black">
            Education
          </h2>

          {education.map((edu, i) => (
            <div
              key={i}
              className="mb-2.75 break-inside-avoid print:break-inside-avoid"
            >
              <div className="flex items-baseline justify-between">
                <span className="text-[12px] font-bold text-black">
                  {edu.degree} {edu.branch ? `in ${edu.branch}` : ``}
                </span>

                <span className="ml-2 whitespace-nowrap text-[10.5px] text-black">
                  {edu.year}
                </span>
              </div>

              <div className="mb-0.5 text-[12px] itlic text-black">
                {edu.college}
                {edu.cgpa && (
                  <span className="ml-[6px]">
                    | CGPA: <strong>{edu.cgpa}</strong>
                  </span>
                )}
              </div>
              {renderDesc(proj.description)}
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

export default ATSTemplate;
