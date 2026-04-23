import { useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";
import { useNavigate } from "react-router-dom";

function CreateContract() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    parties: "",
    startDate: "",
    endDate: "",
    status: "Draft", // ✅ already there
  });

  const navigate = useNavigate();

  const handleSubmit = async () => {
    await axios.post(
      "http://localhost:5000/api/contracts",
      {
        ...form,
        parties: form.parties.split(","),
      },
      { withCredentials: true }
    );

    navigate("/dashboard");
  };

  return (
    <Layout>
      <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-bold mb-4">Create Contract</h2>

        <input
          placeholder="Title"
          className="border p-2 w-full mb-3 rounded"
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <input
          placeholder="Description"
          className="border p-2 w-full mb-3 rounded"
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <input
          placeholder="Parties (comma separated)"
          className="border p-2 w-full mb-3 rounded"
          onChange={(e) => setForm({ ...form, parties: e.target.value })}
        />

        <input
          type="date"
          className="border p-2 w-full mb-3 rounded"
          onChange={(e) => setForm({ ...form, startDate: e.target.value })}
        />

        <input
          type="date"
          className="border p-2 w-full mb-3 rounded"
          onChange={(e) => setForm({ ...form, endDate: e.target.value })}
        />

        {/* ✅ ADD THIS STATUS FIELD */}
        <select
          className="border p-2 w-full mb-4 rounded"
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
        >
          <option value="Draft">Draft</option>
          <option value="Active">Active</option>
          <option value="Executed">Executed</option>
          <option value="Expired">Expired</option>
        </select>

        <button
          onClick={handleSubmit}
          className="bg-indigo-600 text-white px-4 py-2 w-full rounded"
        >
          Create
        </button>
      </div>
    </Layout>
  );
}

export default CreateContract;