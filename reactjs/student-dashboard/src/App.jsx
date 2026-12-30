import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import StudentCard from "./components/StudentCard";
import "./App.css";

function App() {
  return (
    <>
      <Header />

      <main className="grid">
        <StudentCard title="Attendance" value="92%" />
        <StudentCard title="CGPA" value="9" />
        <StudentCard title="Courses" value="6" />
        <StudentCard title="Projects" value="4" />
        <StudentCard title="Assignments" value="12" />
      </main>

      <Footer />
    </>
  );
}

export default App;