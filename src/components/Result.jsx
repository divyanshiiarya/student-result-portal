import { useNavigate, useParams } from "react-router-dom";

function Result({ student, subjects }) {

  const navigate = useNavigate();

  const { semester } = useParams();


  // Only subjects belonging to selected semester

  const semesterSubjects = subjects.filter(
    (subject) => subject.semester === semester
  );


  return (

    <main className="max-w-5xl mx-auto px-6 py-10">

      <div className="bg-white rounded-2xl
      border border-slate-200 shadow-sm p-7">

        {/* TITLE */}

        <div className="mb-7">

          <h2 className="text-xl font-bold text-slate-800">
            Student Result
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Semester {semester}
          </p>

        </div>


        {/* STUDENT INFORMATION */}

        <div className="grid grid-cols-2
        md:grid-cols-4 gap-4 mb-8">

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
              Semester
            </p>

            <p className="font-semibold mt-1">
              Semester {semester}
            </p>

          </div>

        </div>


        {/* SUBJECT DETAILS */}

        <h3 className="text-lg font-bold text-slate-800 mb-4">
          Subject Details
        </h3>


        {semesterSubjects.length === 0 ? (

          <div className="border border-dashed
          border-slate-300 rounded-lg p-8 text-center">

            <p className="text-slate-500">
              No subjects found for Semester {semester}.
            </p>

          </div>

        ) : (

          <div className="space-y-3">

            {semesterSubjects.map((subject, index) => (

              <div
                key={index}
                className="border border-slate-200
                rounded-lg p-4 grid grid-cols-2
                md:grid-cols-5 gap-4"
              >

                <div>

                  <p className="text-xs text-slate-400">
                    Subject
                  </p>

                  <p className="font-medium">
                    {subject.subjectName}
                  </p>

                </div>


                <div>

                  <p className="text-xs text-slate-400">
                    Theory
                  </p>

                  <p className="font-medium">
                    {subject.theoryMarks}
                  </p>

                </div>


                <div>

                  <p className="text-xs text-slate-400">
                    ICA
                  </p>

                  <p className="font-medium">
                    {subject.icaMarks}
                  </p>

                </div>


                <div>

                  <p className="text-xs text-slate-400">
                    Credits
                  </p>

                  <p className="font-medium">
                    {subject.credits}
                  </p>

                </div>


                <div>

                  <p className="text-xs text-slate-400">
                    Total
                  </p>

                  <p className="font-medium">
                    {Number(subject.theoryMarks) +
                      Number(subject.icaMarks)}
                  </p>

                </div>

              </div>

            ))}

          </div>

        )}


        {/* BACK BUTTON */}

        <button
          onClick={() => navigate("/")}
          className="mt-7 bg-slate-800
          hover:bg-slate-900 text-white
          px-5 py-3 rounded-lg font-medium"
        >
          Back to Home
        </button>

      </div>

    </main>

  );

}

export default Result;