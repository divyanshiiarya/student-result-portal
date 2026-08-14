import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ResultForm() {

  const navigate = useNavigate();

  const [semester, setSemester] = useState("");


  const handleSubmit = (e) => {

    e.preventDefault();

    navigate(`/result/${semester}`);

  };


  return (

    <main className="max-w-xl mx-auto px-6 py-10">

      <div className="bg-white rounded-2xl
      border border-slate-200 shadow-sm p-7">

        <h2 className="text-xl font-bold text-slate-800">
          View Result
        </h2>

        <p className="text-sm text-slate-500 mt-1 mb-7">
          Select the semester you want to view.
        </p>


        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          <div>

            <label className="block text-sm
            font-medium text-slate-700 mb-2">
              Semester
            </label>

            <select
              value={semester}
              onChange={(e) => setSemester(e.target.value)}
              required
              className="w-full border border-slate-300
              rounded-lg px-4 py-3 outline-none
              focus:ring-2 focus:ring-blue-500"
            >

              <option value="">
                Select Semester
              </option>

              <option value="1">
                Semester 1
              </option>

              <option value="2">
                Semester 2
              </option>

              <option value="3">
                Semester 3
              </option>

              <option value="4">
                Semester 4
              </option>

              <option value="5">
                Semester 5
              </option>

              <option value="6">
                Semester 6
              </option>

            </select>

          </div>


          <div className="flex gap-3">

            <button
              type="button"
              onClick={() => navigate("/")}
              className="flex-1 bg-slate-100
              hover:bg-slate-200 text-slate-700
              py-3 rounded-lg font-medium"
            >
              Back
            </button>


            <button
              type="submit"
              className="flex-1 bg-blue-600
              hover:bg-blue-700 text-white
              py-3 rounded-lg font-medium"
            >
              Show Result
            </button>

          </div>

        </form>

      </div>

    </main>

  );

}

export default ResultForm;