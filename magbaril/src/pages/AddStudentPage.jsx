import React, { useState } from 'react';
import supabase from '../utils/supabase';

// Mock initial data structure (simulating editing an existing student)
const initialStudentData = {
    firstName: "Samantha Eve",
    lastName: "Valentine",
    yearLevel: 3,
    course: "BSIT"
};

// Custom Input Component for reusability and clean styling
const TextInput = ({ label, name, value, onChange, type = 'text', placeholder = '' }) => (
    <div>
        <label htmlFor={name} className="block text-sm font-semibold text-gray-700 mb-1">
            {label}
        </label>
        <input
            type={type}
            name={name}
            id={name}
            value={value}
            onChange={onChange}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white 
                       focus:ring-2 focus:ring-purple-500 focus:border-purple-500 
                       transition duration-300 ease-in-out shadow-sm text-gray-900"
            placeholder={placeholder || `Enter ${label}`}
        />
    </div>
);

const AddStudentPage = () => {
    // State to manage the form data
    const [formData, setFormData] = useState(initialStudentData);

    // Handler for input changes
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [name]: name === 'yearLevel' ? Number(value) : value // Convert yearLevel to number
        }));
    };

    // Handler for form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        const StudentData = {
            ...formData,
            yearLevel: parseInt(formData.yearLevel) // Ensure yearLevel is a number
        }

        const { data, error } = await supabase
            .from("students")
            .insert([StudentData])

    };





    // Helper to format the created_at timestamp for display
    const formattedDate = new Date(formData.created_at).toLocaleString('en-US', {
        year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
    });

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 sm:p-6">
            <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden transform transition duration-500 hover:shadow-3xl">

                {/* Header with Gradient */}
                <div className="p-8 bg-gradient-to-r from-purple-600 to-indigo-600">
                    <h1 className="text-4xl font-extrabold text-white">
                        Enroll Student Profile 📝
                    </h1>
                    <p className="text-purple-200 mt-1">
                        Input or edit the student's personal and academic details below.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-8">

                    {/* Meta Data Section (Non-editable, stylistic display) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-b pb-6 border-gray-200">
                        <div className="bg-purple-50 p-4 rounded-xl">
                            <label className="block text-xs font-medium uppercase text-purple-600">Student ID</label>
                            <p className="text-lg font-bold text-gray-800 mt-1">{formData.id}</p>
                        </div>
                        <div className="bg-purple-50 p-4 rounded-xl">
                            <label className="block text-xs font-medium uppercase text-purple-600">Profile Created</label>
                            <p className="text-lg font-bold text-gray-800 mt-1">{formattedDate}</p>
                        </div>
                    </div>

                    {/* Personal Details Section */}
                    <div className="space-y-6">
                        <h2 className="text-xl font-bold text-gray-800 border-l-4 border-purple-500 pl-3">Personal Details</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <TextInput
                                label="First Name"
                                name="firstName"
                                value={formData.firstName}
                                onChange={handleChange}
                                placeholder="e.g., Samantha Eve"
                            />
                            <TextInput
                                label="Last Name"
                                name="lastName"
                                value={formData.lastName}
                                onChange={handleChange}
                                placeholder="e.g., Valentine"
                            />
                        </div>
                    </div>

                    {/* Academic Details Section */}
                    <div className="space-y-6 pt-6 border-t border-gray-200">
                        <h2 className="text-xl font-bold text-gray-800 border-l-4 border-purple-500 pl-3">Academic Details</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            {/* Course Input */}
                            <TextInput
                                label="Course"
                                name="course"
                                value={formData.course}
                                onChange={handleChange}
                                placeholder="e.g., BSIT"
                            />

                            {/* Year Level Select */}
                            <div>
                                <label htmlFor="yearLevel" className="block text-sm font-semibold text-gray-700 mb-1">
                                    Year Level
                                </label>
                                <div className="relative">
                                    <select
                                        name="yearLevel"
                                        id="yearLevel"
                                        value={formData.yearLevel}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-2 border border-gray-300 bg-white rounded-lg 
                                                   focus:ring-2 focus:ring-purple-500 focus:border-purple-500 
                                                   transition duration-300 ease-in-out shadow-sm text-gray-900 appearance-none"
                                    >
                                        <option value="" disabled>Select Academic Year</option>
                                        {[1, 2, 3, 4, 5].map(year => (
                                            <option key={year} value={year}>{year}{year === 1 ? 'st' : year === 2 ? 'nd' : year === 3 ? 'rd' : 'th'} Year</option>
                                        ))}
                                    </select>
                                    {/* Custom Dropdown Icon */}
                                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                                        <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 6.757 7.586 5.343 9z" /></svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full py-3 px-4 border border-transparent rounded-xl shadow-lg 
                                   text-lg font-semibold text-white bg-indigo-500 
                                   hover:bg-indigo-600 hover:shadow-xl 
                                   focus:outline-none focus:ring-4 focus:ring-indigo-300 
                                   transition duration-300 ease-in-out transform hover:scale-[1.01]"
                    >
                        <span className="flex items-center justify-center">
                            Save & Enroll Student
                            <svg className="ml-2 h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        </span>
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddStudentPage;