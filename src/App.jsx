import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import StudentForm from "./components/StudentForm";
import SubjectForm from "./components/SubjectForm";
import ResultForm from "./components/ResultForm";
import Result from "./components/Result";

function App() {

  const student = {
    name: "Divyanshi Arya",
    sap: "40721240047",
    course: "B.Sc Computer Science",
    rollNo: "C051"
  };


  const [subjects, setSubjects] = useState([]);


  const addSubject = (subject) => {

    setSubjects((previousSubjects) => [
      ...previousSubjects,
      subject
    ]);

  };


  return (

    <div className="min-h-screen bg-slate-50">

      {/* HEADER */}

      <header className="bg-slate-900 text-white">

        <div className="max-w-5xl mx-auto px-6 py-6">

          <h1 className="text-2xl font-bold">
            Student Result Portal
          </h1>

          <p className="text-sm text-slate-400 mt-1">
            Student academic result management
          </p>

        </div>

      </header>


      {/* ROUTES */}

      <Routes>

        {/* HOME */}

        <Route
          path="/"
          element={
            <StudentForm
              student={student}
            />
          }
        />


        {/* ADD SUBJECT */}

        <Route
          path="/subject"
          element={
            <SubjectForm
              addSubject={addSubject}
            />
          }
        />


        {/* RESULT SEARCH */}

        <Route
          path="/result-form"
          element={
            <ResultForm />
          }
        />


        {/* RESULT */}

        <Route
          path="/result/:semester"
          element={
            <Result
              student={student}
              subjects={subjects}
            />
          }
        />

      </Routes>

    </div>

  );

}

export default App;