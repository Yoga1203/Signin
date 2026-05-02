import { useState, useEffect } from "react";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    gender: "",
    agree: false,
  });

  // Dark mode applied to <html>
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowModal(true);
  };

  return (
    <div className="bg-gray-100 dark:bg-gray-900 min-h-screen flex items-center justify-center">

      <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg w-96">

        {/* Toggle */}
        <div className="flex justify-end mb-4">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-3 py-1 bg-gray-200 dark:bg-gray-700 rounded"
          >
            🌙 Toggle
          </button>
        </div>

        <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
          Sign Up
        </h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Name"
            required
            onChange={handleChange}
            className="w-full mb-3 p-2 border rounded dark:bg-gray-700 dark:text-white"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            required
            onChange={handleChange}
            className="w-full mb-3 p-2 border rounded dark:bg-gray-700 dark:text-white"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            required
            onChange={handleChange}
            className="w-full mb-3 p-2 border rounded dark:bg-gray-700 dark:text-white"
          />

          <div className="mb-3 text-gray-700 dark:text-white">
            <label className="mr-2">Gender:</label>
            <input
              type="radio"
              name="gender"
              value="Male"
              onChange={handleChange}
              required
            />{" "}
            Male
            <input
              type="radio"
              name="gender"
              value="Female"
              onChange={handleChange}
              className="ml-2"
            />{" "}
            Female
          </div>

          <div className="mb-3 text-gray-700 dark:text-white">
            <input
              type="checkbox"
              name="agree"
              onChange={handleChange}
              required
            />{" "}
            I agree to terms
          </div>

          <button
            type="submit"
            className="w-full bg-blue-500 text-white p-2 rounded"
          >
            Sign Up
          </button>
        </form>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white dark:bg-gray-800 p-6 rounded w-80">

            <h2 className="text-xl font-bold mb-3 text-gray-800 dark:text-white">
              Submitted Details
            </h2>

            <p className="dark:text-white"><b>Name:</b> {formData.name}</p>
            <p className="dark:text-white"><b>Email:</b> {formData.email}</p>
            <p className="dark:text-white"><b>Password:</b> {formData.password}</p>
            <p className="dark:text-white"><b>Gender:</b> {formData.gender}</p>
            <p className="dark:text-white">
              <b>Agreed:</b> {formData.agree ? "Yes" : "No"}
            </p>

            <button
              onClick={() => setShowModal(false)}
              className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
<div className="bg-green-500 text-white p-4">
  Tailwind Working ✅
</div>

export default App;