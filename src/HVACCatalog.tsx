import { useState } from "react";
import data from "./data/carrier_catalog.json";

export default function HVACCatalog() {
  const [selectedLine, setSelectedLine] = useState(null as any);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredLines = data.productLines.filter(
    (line) =>
      line.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      line.models.some((m) => m.name.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">HVAC Product Catalog - {data.brand}</h1>
      <input
        type="text"
        placeholder="Search by model or product line..."
        className="mb-4 p-2 border rounded w-full"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {!selectedLine ? (
        <div className="grid gap-4">
          {filteredLines.map((line, idx) => (
            <div
              key={idx}
              onClick={() => setSelectedLine(line)}
              className="p-4 bg-white rounded-2xl shadow hover:shadow-md cursor-pointer"
            >
              <h2 className="text-lg font-semibold">{line.name}</h2>
              <p>{line.models.length} models</p>
            </div>
          ))}
        </div>
      ) : (
        <div>
          <button
            className="text-sm text-blue-500 underline mb-4"
            onClick={() => setSelectedLine(null)}
          >
            ← Back to Product Lines
          </button>
          <h2 className="text-xl font-bold mb-2">{selectedLine.name}</h2>
          <div className="grid gap-4">
            {selectedLine.models
              .filter(
                (model) =>
                  model.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                  selectedLine.name.toLowerCase().includes(searchTerm.toLowerCase())
              )
              .map((model, i) => (
                <div key={i} className="p-4 bg-white rounded-2xl shadow">
                  <h3 className="font-medium text-lg">{model.name}</h3>
                  <p>Voltage: {model.voltage}</p>
                  <p>Phase: {model.phase}</p>
                  <p>SEER: {model.seer}</p>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
