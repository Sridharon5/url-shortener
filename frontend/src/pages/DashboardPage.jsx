import { useState } from "react";
import URLForm from "../components/url/URLForm";
import URLTable from "../components/url/URLTable";
import StatsCard from "../components/url/StatsCard";
import EmptyState from "../components/common/EmptyState";

function DashboardPage() {
  const [urls, setUrls] = useState([
    {
      id: 1,
      originalUrl: "https://google.com",
      shortUrl: "short.ly/abc123",
      clicks: 12,
    },

    {
      id: 2,
      originalUrl: "https://youtube.com",
      shortUrl: "short.ly/xyz789",
      clicks: 45,
    },
  ]);
  const [searchTerm, setSearchTerm] = useState("");
  const filteredUrls = urls.filter((url) =>
    url.originalUrl.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="max-w-6xl mx-auto p-8">
      <h1 className="text-4xl font-bold text-slate-800 mb-8">Dashboard</h1>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-6 mb-10">
        <StatsCard title="Total URLs" value={urls.length} />

        <StatsCard
          title="Total Clicks"
          value={urls.reduce((total, url) => total + url.clicks, 0)}
        />

        <StatsCard title="Active Links" value={urls.length} />
      </div>

      <URLForm urls={urls} setUrls={setUrls} />
      <div className="bg-white p-4 rounded-2xl shadow mt-8">
        <input
          type="text"
          placeholder="Search URLs..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      {filteredUrls.length === 0 ? (
        <EmptyState message="No URLs Found" />
      ) : (
        <URLTable urls={filteredUrls} setUrls={setUrls} />
      )}
    </div>
  );
}

export default DashboardPage;
