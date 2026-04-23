import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [contracts, setContracts] = useState([]);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  // ✅ KEEP FUNCTION (same as yours)
  const fetchContracts = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/contracts",
        { withCredentials: true }
      );
      setContracts(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ✅ FIX: wrap call inside async function
  useEffect(() => {
    const loadData = async () => {
      await fetchContracts();
    };

    loadData();
  }, []); // DO NOT add fetchContracts here

  // ✅ DELETE FUNCTION (unchanged)
  const handleDelete = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/contracts/${id}`,
        { withCredentials: true }
      );

      fetchContracts(); // refresh list
    } catch (err) {
      console.log(err);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Draft":
        return "bg-gray-200 text-gray-700";
      case "Active":
        return "bg-green-100 text-green-700";
      case "Executed":
        return "bg-blue-100 text-blue-700";
      case "Expired":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-200 text-gray-700";
    }
  };

  return (
    <Layout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Contracts</h1>

        {user?.role === "Admin" && (
          <button
            onClick={() => navigate("/create")}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
          >
            + New Contract
          </button>
        )}
      </div>

      <div className="space-y-4">
        {contracts.map((c) => (
          <div
            key={c._id}
            className="bg-white p-4 rounded-xl shadow flex justify-between items-center"
          >
            <div>
              <h2 className="font-semibold text-lg">{c.title}</h2>

              <span
                className={`inline-block mt-1 px-2 py-1 text-xs rounded ${getStatusColor(
                  c.status
                )}`}
              >
                {c.status}
              </span>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => navigate(`/contract/${c._id}`)}
                className="px-3 py-1 bg-gray-200 rounded"
              >
                View
              </button>

              {user?.role === "Admin" && (
                <>
                  <button
                    onClick={() => navigate(`/edit/${c._id}`)}
                    className="px-3 py-1 bg-indigo-500 text-white rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(c._id)}
                    className="px-3 py-1 bg-red-500 text-white rounded"
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </Layout>
  );
}

export default Dashboard;