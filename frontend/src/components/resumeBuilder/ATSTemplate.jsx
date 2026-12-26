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

      {summary && (
        <section className="mb-3.25">
          <h2 className="mt-0 mb-2.25 border-b-[1.5px] border-black pb-0.75 text-[10.5px] font-bold uppercase tracking-[0.14em] text-black">
            Professional Summary
          </h2>

          <p className="m-0 text-[11px] leading-[1.65] text-black">{summary}</p>
        </section>
      )}

      {skillList.length > 0 && (
        <section className="mb-3.25">
          <h2 className="mt-0 mb-2.25 border-b-[1.5px] border-black pb-0.75 text-[10.5px] font-bold uppercase tracking-[0.14em] text-black">
            Technical Skills
          </h2>

          
        </section>
      )}
    </div>
  );
}

export default ATSTemplate;
