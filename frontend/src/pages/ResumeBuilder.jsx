import React, { useState } from "react";
import ResumeForm from "../components/resumeBuilder/ResumeForm.jsx";
import initialData from "../components/resumeBuilder/initialData.js";

function ResumeBuilder({ user, setUser }) {
  const [step, setSteps] = useState(6);
  const [data, setData] = useState(initialData);
  return (
    <div className="min-h-screen max-w-2xl mx-auto mt-5">
      {/* step 1 */}
      <ResumeForm step={step} data={data} setData={setData} />

      {/* step 2 */}
    </div>
  );
}

export default ResumeBuilder;
