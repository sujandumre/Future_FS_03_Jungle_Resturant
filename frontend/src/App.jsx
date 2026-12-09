
import { useEffect, useState } from "react";
import api from "./services/api";

function App() {
  const [message, setMessage] = useState("Connecting to server...");

  useEffect(() => {
    const checkServer = async () => {
      try {
        const response = await api.get("/health");
        setMessage(response.data.message);
      } catch (error) {
        setMessage("Backend connection failed.");
        console.error(error);
      }
    };

    checkServer();
  }, []);

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#10251d] text-[#f4f0e7]">
      <div className="text-center p-8">
        <h1 className="text-4xl font-bold mb-4">
          The Jungle Restaurant & Bar
        </h1>
        <p className="text-[#c5a46d]">{message}</p>
      </div>
    </main>
  );
}

export default App;
