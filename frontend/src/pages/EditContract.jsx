import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";
import { useNavigate, useParams } from "react-router-dom";

function EditContract() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    parties: "",
    startDate: "",
    endDate: "",
    status: "Draft",
  });

  const { id } = useParams();
  const navigate = useNavigate();

  // ✅ FETCH CONTRACT DATA
  useEffect(() => {
    const fetchContract = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/contracts/${id}`,
          { withCredentials: true }
        );

        const data = res.data;

        setForm({
          title: data.title || "",
          description: data.description || "",
          parties: data.parties?.join(", ") || "",
          startDate: data.startDate?.split("T")[0] || "",
          endDate: data.endDate?.split("T")[0] || "",
          status: data.status || "Draft",
        });
      } catch (err) {
        console.log(err);
      }
    };

    fetchContract();
  }, [id]);

  // ✅ UPDATE HANDLER
  const handleUpdate = async () => {
    try {
      await axios.put(
        `http://localhost:5000/api/contracts/${id}`,
        {
          ...form,
          parties: form.parties.split(","),
        },
        { withCredentials: true }
      );

      navigate("/dashboard");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Layout>
      <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-bold mb-4">Edit Contract</h2>

        <input
          value={form.title}
          placeholder="Title"
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="border p-2 w-full mb-3 rounded"
        />

        <input
          value={form.description}
          placeholder="Description"
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
          className="border p-2 w-full mb-3 rounded"
        />

        <input
          value={form.parties}
          placeholder="Parties (comma separated)"
          onChange={(e) =>
            setForm({ ...form, parties: e.target.value })
          }
          className="border p-2 w-full mb-3 rounded"
        />

        <input
          type="date"
          value={form.startDate}
          onChange={(e) =>
            setForm({ ...form, startDate: e.target.value })
          }
          className="border p-2 w-full mb-3 rounded"
        />

        <input
          type="date"
          value={form.endDate}
          onChange={(e) =>
            setForm({ ...form, endDate: e.target.value })
          }
          className="border p-2 w-full mb-3 rounded"
        />

        {/* ✅ STATUS FIELD */}
        <select
          value={form.status}
          onChange={(e) =>
            setForm({ ...form, status: e.target.value })
          }
          className="border p-2 w-full mb-4 rounded"
        >
          <option value="Draft">Draft</option>
          <option value="Active">Active</option>
          <option value="Executed">Executed</option>
          <option value="Expired">Expired</option>
        </select>

        <button
          onClick={handleUpdate}
          className="bg-indigo-600 text-white px-4 py-2 w-full rounded"
        >
          Update
        </button>
      </div>
    </Layout>
  );
}

export default EditContract;