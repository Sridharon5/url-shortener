import { useState } from "react";

import Button from "../common/Button";

function URLForm({ urls, setUrls }) {

  const [url, setUrl] = useState("");

  const handleSubmit = () => {

    if (!url) return;

    const newUrl = {
      id: Date.now(),
      originalUrl: url,
      shortUrl:
        "short.ly/" +
        Math.random().toString(36).substring(2, 7),
      clicks: 0,
    };

    setUrls([newUrl, ...urls]);

    setUrl("");
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow">

      <h2 className="text-2xl font-bold mb-4">
        Shorten Your URL
      </h2>

      <div className="flex gap-4">

        <input
          type="text"
          placeholder="Enter long URL..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="flex-1 border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <Button
          text="Shorten"
          onClick={handleSubmit}
        />

      </div>

    </div>
  );
}

export default URLForm;