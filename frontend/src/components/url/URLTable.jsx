import { useState } from "react";

function URLTable({ urls, setUrls }) {

  const [copiedId, setCopiedId] = useState(null);

  const handleDelete = (id) => {

    const filteredUrls =
      urls.filter((url) => url.id !== id);

    setUrls(filteredUrls);
  };

  const handleCopy = async (shortUrl, id) => {

    try {

      await navigator.clipboard.writeText(shortUrl);

      setCopiedId(id);

      setTimeout(() => {
        setCopiedId(null);
      }, 2000);

    } catch (error) {
      console.log("Copy failed");
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow p-6 mt-8">

      <h2 className="text-2xl font-bold mb-6">
        Recent URLs
      </h2>

      <div className="overflow-x-auto">

        <table className="w-full border-collapse">

          <thead>

            <tr className="border-b border-slate-200 text-left">

              <th className="pb-4">
                Original URL
              </th>

              <th className="pb-4">
                Short URL
              </th>

              <th className="pb-4">
                Clicks
              </th>

              <th className="pb-4">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {urls.map((url) => (

              <tr
                key={url.id}
                className="border-b border-slate-100"
              >

                <td className="py-4">
                  {url.originalUrl}
                </td>

                <td className="py-4 text-blue-600">
                  {url.shortUrl}
                </td>

                <td className="py-4">
                  {url.clicks}
                </td>

                <td className="py-4">

                  <div className="flex gap-3">

                    <button
                      onClick={() =>
                        handleCopy(
                          url.shortUrl,
                          url.id
                        )
                      }
                      className="bg-slate-800 text-white px-4 py-2 rounded-lg hover:bg-slate-900 transition"
                    >
                      {
                        copiedId === url.id
                          ? "Copied!"
                          : "Copy"
                      }
                    </button>

                    <button
                      onClick={() =>
                        handleDelete(url.id)
                      }
                      className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
                    >
                      Delete
                    </button>

                  </div>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default URLTable;