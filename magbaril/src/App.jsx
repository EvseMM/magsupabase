import { BrowserRouter, Routes, Route } from "react-router";
import StudentsPage from "./pages/StudentsPage";
import AddStudentPage from "./pages/AddStudentPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StudentsPage />} />
        <Route path="/add-student" element={<AddStudentPage />} />
      </Routes>
    </BrowserRouter>
  );
}
