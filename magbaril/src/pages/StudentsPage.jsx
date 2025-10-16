import { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router";  // <-- import useNavigate
import supabase from "../utils/supabase";

export default function StudentsPage() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();  // <-- initialize navigate

  const getStudents = async () => {
    setLoading(true);
    setError(null);
    try {
      const { data, error } = await supabase
        .from("students")
        .select("id, firstName, lastName, yearLevel, course, created_at")
        .order("lastName", { ascending: true });

      if (error) throw error;
      setStudents(data || []);
    } catch (err) {
      console.error("Error fetching students:", err.message);
      setError("Failed to load students. Please check your Supabase connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getStudents();
  }, []);

  const formatTimestamp = (timestamp) =>
    new Date(timestamp).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

  const filteredStudents = useMemo(() => {
    if (!searchTerm) return students;
    const lowerTerm = searchTerm.toLowerCase();
    return students.filter(
      ({ firstName, lastName, course }) =>
        firstName.toLowerCase().includes(lowerTerm) ||
        lastName.toLowerCase().includes(lowerTerm) ||
        course.toLowerCase().includes(lowerTerm)
    );
  }, [searchTerm, students]);

  if (loading)
    return (
      <main className="p-8 flex justify-center items-center h-screen bg-gradient-to-r from-indigo-100 via-purple-100 to-pink-100">
        <div className="flex items-center space-x-3 text-indigo-600">
          <svg
            className="animate-spin h-7 w-7"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
          </svg>
          <span className="text-lg font-semibold tracking-wide">Loading students...</span>
        </div>
      </main>
    );

  if (error)
    return (
      <main className="p-8 text-center text-red-700 bg-red-50 border border-red-300 rounded-lg max-w-lg mx-auto mt-20">
        <p className="font-semibold text-lg">Error: {error}</p>
      </main>
    );

  if (students.length === 0)
    return (
      <main className="p-8 text-center bg-yellow-50 border border-yellow-300 rounded-lg max-w-lg mx-auto mt-20">
        <p className="font-semibold text-yellow-800 text-lg">
          No student records found in the database.
        </p>
      </main>
    );

  return (
    <main className="min-h-screen bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50 p-6 sm:p-12">
      <div className="max-w-7xl mx-auto shadow-lg rounded-2xl bg-white ring-1 ring-indigo-100">
        <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between px-8 py-6 border-b border-indigo-100 space-y-4 sm:space-y-0">
          <h1 className="text-4xl font-extrabold text-indigo-900 tracking-tight">
            Student Roster 📚
          </h1>

          <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 w-full sm:w-auto">
            <input
              type="search"
              placeholder="Search by name or course..."
              className="flex-grow sm:flex-grow-0 px-4 py-3 rounded-lg border border-indigo-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none shadow-sm text-indigo-700 placeholder-indigo-400 transition mb-3 sm:mb-0"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              aria-label="Search students"
            />
            <button
              onClick={() => navigate("/add-student")}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg shadow-md transition focus:outline-none focus:ring-2 focus:ring-indigo-400"
              type="button"
            >
              + Add Student
            </button>
          </div>
        </header>

        <section className="overflow-x-auto">
          <table className="min-w-full divide-y divide-indigo-200">
            <thead className="bg-indigo-600 sticky top-0 z-10">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-white rounded-tl-2xl">
                  ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-white">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-white">
                  Course
                </th>
                <th className="px-6 py-3 text-center text-xs font-semibold uppercase tracking-wider text-white">
                  Year
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-white rounded-tr-2xl">
                  Joined
                </th>
              </tr>
            </thead>

            <tbody className="bg-white divide-y divide-indigo-100">
              {filteredStudents.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="text-center py-8 text-indigo-700 font-medium italic"
                  >
                    No students match your search.
                  </td>
                </tr>
              ) : (
                filteredStudents.map((student, idx) => (
                  <tr
                    key={student.id}
                    className={`transition duration-300 ${
                      idx % 2 === 0 ? "bg-indigo-50" : "bg-white"
                    } hover:shadow-lg hover:bg-indigo-100 cursor-pointer`}
                  >
                    <td className="px-6 py-4 whitespace-nowrap font-mono text-indigo-900">
                      #{student.id.toString().padStart(3, "0")}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="font-semibold text-indigo-800">
                        {student.firstName} {student.lastName}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-block px-3 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800 tracking-wide shadow-inner">
                        {student.course.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center text-indigo-600 font-semibold">
                      {student.yearLevel}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-indigo-500 text-sm font-mono">
                      {formatTimestamp(student.created_at)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </section>
      </div>
    </main>
  );
}
