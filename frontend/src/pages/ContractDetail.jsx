import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";
import { useParams } from "react-router-dom";

function ContractDetail() {
  const { id } = useParams();
  const [contract, setContract] = useState(null);

  useEffect(() => {
    const fetch = async () => {
      const res = await axios.get(
        `http://localhost:5000/api/contracts/${id}`,
        { withCredentials: true }
      );
      setContract(res.data);
    };

    fetch();
  }, [id]);

  if (!contract) return null;

  return (
    <Layout>
      <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow">
        <h1 className="text-2xl font-bold mb-3">{contract.title}</h1>

        <p className="mb-3 text-gray-600">{contract.description}</p>

        <p><strong>Status:</strong> {contract.status}</p>
        <p><strong>Parties:</strong> {contract.parties?.join(", ")}</p>

        <p className="mt-3 text-sm text-gray-400">
          Created: {new Date(contract.createdAt).toLocaleDateString()}
        </p>
      </div>
    </Layout>
  );
}

export default ContractDetail;