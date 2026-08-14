import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SubjectForm({ addSubject }) {

  const navigate = useNavigate();

  const [subject, setSubject] = useState({
    subjectName: "",
    theoryMarks: "",
    icaMarks: "",
    credits: "",
    semester: ""
  });

  const [error, setError] = useState("");


  const handleChange = (e) => {

    setSubject({
      ...subject,
      [e.target.name]: e.target.value
    });

    setError("");
  };


  const handleSubmit = (e) => {

    e.preventDefault();

    // Subject name validation
    if (subject.subjectName.trim() === "") {
      setError("Please enter the subject name.");
      return;
    }

    // Theory marks validation
    if (
      Number(subject.theoryMarks) < 0 ||
      Number(subject.theoryMarks) > 100
    ) {
      setError("Theory marks must be between 0 and 100.");
      return;
    }

    // ICA marks validation
    if (
      Number(subject.icaMarks) < 0 ||
      Number(subject.icaMarks) > 100
    ) {
      setError("ICA marks must be between 0 and 100.");
      return;
    }

    // Credits validation
    if (Number(subject.credits) <= 0) {
      setError("Credits must be greater than 0.");
      return;
    }

    // Semester validation
    if (subject.semester === "") {
      setError("Please select a semester.");
      return;
    }

    // If everything is valid
    addSubject(subject);

    navigate("/");
  };


  return (

    <main className="max-w-xl mx-auto px-6 py-10">

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-7">

        <h2 className="text-xl font-bold text-slate-800">
          Add Subject
        </h2>

        <p className="text-sm text-slate-500 mt-1 mb-7">
          Enter subject marks, credits and semester.
        </p>


        {/* ERROR MESSAGE */}

        {error && (
          <div className="bg-red-50 border border-red-200
          text-red-600 rounded-lg p-3 mb-5 text-sm">
            {error}
          </div>
        )}


        <form onSubmit={handleSubmit} className="space-y-5">

          {/* SUBJECT NAME */}

          <div>

            <label className="block text-sm font-medium
            text-slate-700 mb-2">
              Subject Name
            </label>

            <input
              type="text"
              name="subjectName"
              value={subject.subjectName}
              onChange={handleChange}
              placeholder="e.g. Web Development"
              className="w-full border border-slate-300
              rounded-lg px-4 py-3 outline-none
              focus:ring-2 focus:ring-blue-500"
            />

          </div>


          {/* THEORY + ICA */}

          <div className="grid grid-cols-2 gap-4">

            <div>

              <label className="block text-sm font-medium
              text-slate-700 mb-2">
                Theory Marks
              </label>

              <input
                type="number"
                name="theoryMarks"
                value={subject.theoryMarks}
                onChange={handleChange}
                min="0"
                max="100"
                className="w-full border border-slate-300
                rounded-lg px-4 py-3 outline-none
                focus:ring-2 focus:ring-blue-500"
              />

            </div>


            <div>

              <label className="block text-sm font-medium
              text-slate-700 mb-2">
                ICA Marks
              </label>

              <input
                type="number"
                name="icaMarks"
                value={subject.icaMarks}
                onChange={handleChange}
                min="0"
                max="100"
                className="w-full border border-slate-300
                rounded-lg px-4 py-3 outline-none
                focus:ring-2 focus:ring-blue-500"
              />

            </div>

          </div>


          {/* CREDITS */}

          <div>

            <label className="block text-sm font-medium
            text-slate-700 mb-2">
              Credits
            </label>

            <input
              type="number"
              name="credits"
              value={subject.credits}
              onChange={handleChange}
              min="1"
              placeholder="e.g. 4"
              className="w-full border border-slate-300
              rounded-lg px-4 py-3 outline-none
              focus:ring-2 focus:ring-blue-500"
            />

          </div>


          {/* SEMESTER */}

          <div>

            <label className="block text-sm font-medium
            text-slate-700 mb-2">
              Semester
            </label>

            <select
              name="semester"
              value={subject.semester}
              onChange={handleChange}
              className="w-full border border-slate-300
              rounded-lg px-4 py-3 outline-none
              focus:ring-2 focus:ring-blue-500"
            >

              <option value="">
                Select Semester
              </option>

              <option value="1">Semester 1</option>
              <option value="2">Semester 2</option>
              <option value="3">Semester 3</option>
              <option value="4">Semester 4</option>
              <option value="5">Semester 5</option>
              <option value="6">Semester 6</option>

            </select>

          </div>


          {/* BUTTONS */}

          <div className="flex gap-3 pt-2">

            <button
              type="button"
              onClick={() => navigate("/")}
              className="flex-1 bg-slate-100
              hover:bg-slate-200 text-slate-700
              py-3 rounded-lg font-medium"
            >
              Cancel
            </button>


            <button
              type="submit"
              className="flex-1 bg-blue-600
              hover:bg-blue-700 text-white
              py-3 rounded-lg font-medium"
            >
              Save Subject
            </button>

          </div>

        </form>

      </div>

    </main>

  );
}

export default SubjectForm;