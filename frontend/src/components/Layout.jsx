import { useNavigate } from "react-router-dom";
import axios from "axios";

function Layout({ children }) {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = async () => {
    await axios.post(
      "http://localhost:5000/api/auth/logout",
      {},
      { withCredentials: true }
    );
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <div className="w-64 bg-white border-r hidden md:flex flex-col">
        <div className="p-6 text-xl font-bold text-indigo-600">
          ContractX
        </div>

        <div className="flex flex-col gap-2 px-4">
          <button onClick={() => navigate("/dashboard")}>
            Dashboard
          </button>

          {user?.role === "Admin" && (
            <button onClick={() => navigate("/create")}>
              Create Contract
            </button>
          )}
        </div>

        <div className="mt-auto p-4">
          <button onClick={handleLogout}>Logout</button>
        </div>
      </div>

      <div className="flex-1 p-6">{children}</div>
    </div>
  );
}

export default Layout;