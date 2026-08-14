import { useNavigate } from "react-router-dom";

function StudentForm({ student }) {

  const navigate = useNavigate();

  return (

    <main className="max-w-5xl mx-auto px-6 py-10">

      <div className="bg-white rounded-2xl
      border border-slate-200 shadow-sm p-7">

        {/* HEADER */}

        <div className="mb-7">

          <h2 className="text-xl font-bold text-slate-800">
            Student Information
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Predefined student information
          </p>

        </div>


        {/* STUDENT DETAILS */}

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

          <div className="bg-slate-50 p-4 rounded-lg">

            <p className="text-xs text-slate-500">
              Name
            </p>

            <p className="font-semibold mt-1">
              {student.name}
            </p>

          </div>


          <div className="bg-slate-50 p-4 rounded-lg">

            <p className="text-xs text-slate-500">
              SAP
            </p>

            <p className="font-semibold mt-1">
              {student.sap}
            </p>

          </div>


          <div className="bg-slate-50 p-4 rounded-lg">

            <p className="text-xs text-slate-500">
              Course
            </p>

            <p className="font-semibold mt-1">
              {student.course}
            </p>

          </div>


          <div className="bg-slate-50 p-4 rounded-lg">

            <p className="text-xs text-slate-500">
              Roll No
            </p>

            <p className="font-semibold mt-1">
              {student.rollNo}
            </p>

          </div>

        </div>


        {/* BUTTONS */}

        <div className="flex gap-3 mt-7">

          <button
            onClick={() => navigate("/subject")}
            className="bg-blue-600 hover:bg-blue-700
            text-white px-5 py-3 rounded-lg
            font-medium"
          >
            Add Subject
          </button>


          <button
            onClick={() => navigate("/result-form")}
            className="bg-slate-800 hover:bg-slate-900
            text-white px-5 py-3 rounded-lg
            font-medium"
          >
            Show Result
          </button>

        </div> 

      </div>

    </main>

  );
}

export default StudentForm;