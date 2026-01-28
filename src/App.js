import React, { useState } from "react";
import { Input } from "./components/ui/input";
import { Button } from "./components/ui/button";
import { Card, CardContent } from "./components/ui/card";

export default function RaceResultsViewer() {
  const [url, setUrl] = useState("");
  const [jsonData, setJsonData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFetch = async () => {
    if (!url) {
      setError("Please enter a URL");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Use CORS proxy to avoid cross-origin restrictions
      const proxyUrl = `https://corsproxy.io/?${encodeURIComponent(url)}`;
      const res = await fetch(proxyUrl);
      if (!res.ok) {
        throw new Error(`HTTP error: ${res.status}`);
      }
      const json = await res.json();
      setJsonData(json);
    } catch (err) {
      setError(`Failed to fetch JSON: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const renderValue = (value, depth = 0) => {
    if (value === null) return <span className="text-gray-400">null</span>;
    if (value === undefined) return <span className="text-gray-400">undefined</span>;

    if (typeof value === "boolean") {
      return <span className="text-purple-600">{value.toString()}</span>;
    }
    if (typeof value === "number") {
      return <span className="text-blue-600">{value}</span>;
    }
    if (typeof value === "string") {
      return <span className="text-green-700">"{value}"</span>;
    }
    if (Array.isArray(value)) {
      if (value.length === 0) return <span className="text-gray-500">[]</span>;
      return (
        <div className="ml-4 border-l-2 border-gray-200 pl-3">
          {value.map((item, idx) => (
            <div key={idx} className="my-1">
              <span className="text-gray-400 text-xs mr-2">[{idx}]</span>
              {renderValue(item, depth + 1)}
            </div>
          ))}
        </div>
      );
    }
    if (typeof value === "object") {
      const entries = Object.entries(value);
      if (entries.length === 0) return <span className="text-gray-500">{"{}"}</span>;
      return (
        <div className="ml-4 border-l-2 border-gray-200 pl-3">
          {entries.map(([key, val]) => (
            <div key={key} className="my-1">
              <span className="text-red-600 font-medium">{key}</span>
              <span className="text-gray-400">: </span>
              {renderValue(val, depth + 1)}
            </div>
          ))}
        </div>
      );
    }
    return String(value);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold">Race Results Viewer</h1>

      <div className="flex gap-2 items-center">
        <Input
          placeholder="Enter JSON URL"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="flex-1"
        />
        <Button onClick={handleFetch} disabled={loading}>
          {loading ? "Loading..." : "Fetch"}
        </Button>
      </div>

      {error && <p className="text-red-500">{error}</p>}

      {jsonData && (
        <Card className="rounded-2xl shadow">
          <CardContent className="p-4">
            <h2 className="text-lg font-semibold mb-4 text-gray-700">JSON Contents</h2>
            <div className="bg-gray-50 rounded-lg p-4 overflow-auto max-h-[600px] font-mono text-sm">
              {renderValue(jsonData)}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

