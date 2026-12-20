import React from "react";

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
    <div className="relative overflow-hidden bg-[#F8F9FA] border-2 border-black/70 rounded-xl shadow-[0_2px_10px_rgba(0, 0,0, 0.5)]"></div>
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
}

export default ResumeForm;
