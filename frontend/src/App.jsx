import { useState } from "react";

function App() {
  const [input, setInput] = useState("");
  const [status, setStatus] = useState("Enter a Spotify link or keyword to start downloading 🎵");
  const [isLoading, setIsLoading] = useState(false);

  const handleDownload = async () => {
  if (!input.trim()) {
    setStatus("⚠️ Please enter a Spotify link or song name.");
    return;
  }

  setIsLoading(true);
  setStatus("⏳ Downloading... please wait.");

  try {
    const response = await fetch("http://127.0.0.1:5000/download", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query: input }),
    });

    const result = await response.json();

    if (response.ok) {
      setStatus(result.message);
    } else {
      setStatus(result.error);
    }
  } catch (error) {
    setStatus("❌ Server error. Please make sure Flask is running.");
  }

  setIsLoading(false);
  setInput("");
};


  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-gray-800">
      {/* Header */}
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-indigo-600">🎶 Music Downloader</h1>
        <p className="text-sm text-gray-500 mt-2">
          Download your favorite tracks, albums, or playlists easily
        </p>
      </header>

      {/* Search Section */}
      <div className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-lg px-4">
        <input
          type="text"
          placeholder="Enter Spotify URL or search for a song..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          onClick={handleDownload}
          disabled={isLoading}
          className={`px-5 py-2 rounded-lg text-white transition ${
            isLoading ? "bg-gray-400 cursor-not-allowed" : "bg-indigo-600 hover:bg-indigo-700"
          }`}
        >
          {isLoading ? "Downloading..." : "Download"}
        </button>
      </div>

      {/* Status Area */}
      <div className="mt-8 text-sm text-gray-600">
        <p>{status}</p>
      </div>
    </div>
  );
}

export default App;
