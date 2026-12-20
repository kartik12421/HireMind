import React from "react";
import { FiTrash2 } from "react-icons/fi";

function Input({ label, value, onChange, placeholder, type = "text" }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-[10px] font-semibold text-black/70 uppercase tracking-wider">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        value={value}
        className="bg-white border-2 border-black/25 text-[#0A0A0A] text-xs rounded-lg px-2.5 py-2 outline-none focus:border-black/60 transition-colors placeholder-black/30 shadow-[0_2px_8px_rgba(0,0,0,0.04)]"
      />
    </div>
  );
}

function TextArea({ label, value, onChange, placeholder, rows = 3 }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-[10px] font-semibold text-black/70 uppercase tracking-wider">
        {label}
      </label>
      <textarea
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        value={value}
        rows={rows}
        className="bg-white border-2 border-black/25 text-[#0A0A0A] text-xs rounded-lg px-2.5 py-2 outline-none focus:border-black/60 transition-colors placeholder-black/30 shadow-[0_2px_8px_rgba(0,0,0,0.04)] resize-none"
      />
    </div>
  );
}

function EntryCard({ children, onRemove }) {
  return (
    <div className="relative rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <button type="button" onClick={onRemove} aria-label="Remove experience" className="absolute right-4 top-4 rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600">
        <FiTrash2 size={13} />
      </button>
      <div className="relative flex flex-col gap-4 pr-8">{children}</div>
    </div>
  );
}

function ResumeForm({ step, data, setData }) {
  if (step === 1) {
    return (
      <div className="flex flex-col gap-3">
        <Input
          label="Full Name"
          placeholder="kartik Joshi"
          onChange={(v) => setData({ ...data, name: v })}
          value={data.name}
        />

        <Input
          label="Email"
          placeholder="kj@example.com"
          onChange={(v) => setData({ ...data, email: v })}
          value={data.email}
        />

        <Input
          label="Phone"
          placeholder="+91 95xxxxxxxx"
          onChange={(v) => setData({ ...data, phone: v })}
          value={data.phone}
        />

        <Input
          label="Location"
          placeholder="Haridwar, Uttarakhand, India"
          onChange={(v) => setData({ ...data, location: v })}
          value={data.location}
        />

        <Input
          label="LinkedIn"
          placeholder="linkedin.com/in/KJ"
          onChange={(v) => setData({ ...data, linkedin: v })}
          value={data.linkedin}
        />

        <Input
          label="GitHub"
          placeholder="github.com/KJ"
          onChange={(v) => setData({ ...data, github: v })}
          value={data.github}
        />
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="flex flex-col gap-3">
        <TextArea
          label="Professional Summary"
          placeholder="Backend Engineer having 5 years of experience in Node.js and Flask..."
          rows={5}
          onChange={(v) => setData({ ...data, summary: v })}
          value={data.summary}
        />

        <p className="text-[15px] text-black/70">This section is optional</p>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className="flex flex-col gap-3">
        <TextArea
          label="Skills (comma seperated)"
          placeholder="javaScript, TypeScript, React.js, Express, HTML5, CSS3, Node.js, PostgresSQL, Git, AWS, Redis, MongoDB, Docker"
          rows={5}
          onChange={(v) => setData({ ...data, skills: v })}
          value={data.skills}
        />

        <p className="text-[15px] text-black/70">This section is optional</p>
      </div>
    );
  }

  if (step === 4) {
    const updateExperience = (index, key, value) => {
      const experience = data.experience.map((entry, i) => i === index ? { ...entry, [key]: value } : entry);
      setData({ ...data, experience });
    };

    const addExperience = () => setData({ ...data, experience: [...data.experience, { company: "", role: "", duration: "", description: "" }] });

    const removeExperience = (index) => setData({ ...data, experience: data.experience.filter((_, i) => i !== index) });

    return (
      <div className="flex flex-col gap-5">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Work experience</h2>
          <p className="mt-1 text-sm text-slate-500">Add roles that show the impact of your work. This section is optional.</p>
        </div>
        {data.experience.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-center">
            <p className="text-sm font-medium text-slate-700">No experience added yet</p>
            <p className="mt-1 text-sm text-slate-500">Add a role to get started.</p>
          </div>
        )}

        {data.experience.map((exp, index) => (
          <EntryCard key={index} onRemove={() => removeExperience(index)}>
            <Input label="Company" placeholder="ABC Technologies" value={exp.company} onChange={(v) => updateExperience(index, "company", v)} />
            <Input label="Role" placeholder="Full Stack Developer" value={exp.role} onChange={(v) => updateExperience(index, "role", v)} />
            <Input label="Duration" placeholder="Jan 2023 - Dec 2024" value={exp.duration} onChange={(v) => updateExperience(index, "duration", v)} />
            <TextArea label="What did you work on?" placeholder="Describe your responsibilities and impact" value={exp.description} onChange={(v) => updateExperience(index, "description", v)} rows={4} />
          </EntryCard>
        ))}
        <button type="button" onClick={addExperience} className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-300">
          + Add experience
        </button>
      </div>
    );
  }

  if (step === 5) {
    const updateProject = (index, key, value) => {
      const projects = data.projects.map((project, i) => i === index ? { ...project, [key]: value } : project);
      setData({ ...data, projects });
    };
    const addProject = () => setData({ ...data, projects: [...data.projects, { name: "", link: "", technologies: "", description: "" }] });
    const removeProject = (index) => setData({ ...data, projects: data.projects.filter((_, i) => i !== index) });

    return (
      <div className="flex flex-col gap-5">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Projects</h2>
          <p className="mt-1 text-sm text-slate-500">Showcase personal, academic, or open-source work. This section is optional.</p>
        </div>
        {data.projects.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-center">
            <p className="text-sm font-medium text-slate-700">No projects added yet</p>
            <p className="mt-1 text-sm text-slate-500">Add a project to get started.</p>
          </div>
        )}
        {data.projects.map((project, index) => (
          <EntryCard key={index} onRemove={() => removeProject(index)}>
            <Input label="Project name" placeholder="Developer portfolio" value={project.name} onChange={(v) => updateProject(index, "name", v)} />
            <Input label="Project link" placeholder="https://example.com" value={project.link} onChange={(v) => updateProject(index, "link", v)} />
            <Input label="Technologies" placeholder="React, Node.js, PostgreSQL" value={project.technologies} onChange={(v) => updateProject(index, "technologies", v)} />
            <TextArea label="Description and impact" placeholder="What does it do, and what did you build?" value={project.description} onChange={(v) => updateProject(index, "description", v)} rows={4} />
          </EntryCard>
        ))}
        <button type="button" onClick={addProject} className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-300">
          + Add project
        </button>
      </div>
    );
  }

  if (step === 6) {
    const updateEducation = (index, key, value) => {
      const education = data.education.map((entry, i) => i === index ? { ...entry, [key]: value } : entry);
      setData({ ...data, education });
    };
    const addEducation = () => setData({ ...data, education: [...data.education, { school: "", degree: "", duration: "", details: "" }] });
    const removeEducation = (index) => setData({ ...data, education: data.education.filter((_, i) => i !== index) });

    return (
      <div className="flex flex-col gap-5">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Education</h2>
          <p className="mt-1 text-sm text-slate-500">Add your degrees, courses, or other relevant study. This section is optional.</p>
        </div>
        {data.education.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-center">
            <p className="text-sm font-medium text-slate-700">No education added yet</p>
            <p className="mt-1 text-sm text-slate-500">Add an education entry to get started.</p>
          </div>
        )}
        {data.education.map((entry, index) => (
          <EntryCard key={index} onRemove={() => removeEducation(index)}>
            <Input label="School or institution" placeholder="University of Example" value={entry.school} onChange={(v) => updateEducation(index, "school", v)} />
            <Input label="Degree or qualification" placeholder="B.S. Computer Science" value={entry.degree} onChange={(v) => updateEducation(index, "degree", v)} />
            <Input label="Duration" placeholder="2021 - 2025" value={entry.duration} onChange={(v) => updateEducation(index, "duration", v)} />
            <TextArea label="Details (optional)" placeholder="Relevant coursework, honors, or achievements" value={entry.details} onChange={(v) => updateEducation(index, "details", v)} rows={3} />
          </EntryCard>
        ))}
        <button type="button" onClick={addEducation} className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-300">
          + Add education
        </button>
      </div>
    );
  }
}

export default ResumeForm;
