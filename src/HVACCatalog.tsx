import React, { useState } from "react";
import data from "./data/carrier_catalog.json";

interface Model {
  name: string;
  voltage: string;
  phase: string;
  seer: string;
}

interface ProductLine {
  name: string;
  models: Model[];
}

const HVACCatalog: React.FC = () => {
  const [selectedLine, setSelectedLine] = useState<ProductLine | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>("");

  const filteredLines = data.productLines.filter((line) =>
    line.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    line.models.some((model) =>
      model.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">
        HVAC Product Catalog - {data.brand}
      </h1>
      <input
        type="text"
        placeholder="Search by product line or model..."
        className="mb-4 p-2 border rounded w-full"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {!selectedLine ? (
        <div className="grid gap-4">
          {filteredLines.map((line, index) => (
            <div
              key={index}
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
            onClick={() => { setSelectedLine(null); setSearchTerm(""); }}
            className="mb-4 text-blue-500 underline"
          >
            ← Back to Product Lines
          </button>
          <h2 className="text-xl font-bold mb-2">{selectedLine.name}</h2>
          <input
            type="text"
            placeholder="Search models..."
            className="mb-4 p-2 border rounded w-full"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div className="grid gap-4">
            {selectedLine.models
              .filter((model) =>
                model.name.toLowerCase().includes(searchTerm.toLowerCase())
              )
              .map((model, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-white rounded-2xl shadow"
                >
                  <h3 className="text-lg font-medium">{model.name}</h3>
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
};

export default HVACCatalog;
