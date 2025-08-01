import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";

const data = {
  brand: "Carrier",
  productLines: [
    {
      name: "Infinity Series",
      models: [
        {
          name: "24VNA9",
          voltage: "208/230V",
          phase: "1 Phase",
          seer: "19 SEER",
        },
        {
          name: "25VNA4",
          voltage: "208/230V",
          phase: "1 Phase",
          seer: "24 SEER",
        },
      ],
    },
    {
      name: "Performance Series",
      models: [
        {
          name: "24SPA6",
          voltage: "208/230V",
          phase: "1 Phase",
          seer: "16 SEER",
        },
      ],
    },
  ],
};

export default function HVACCatalog() {
  const [selectedLine, setSelectedLine] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredLines = data.productLines.filter((line) =>
    line.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    line.models.some((m) => m.name.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">HVAC Product Catalog - {data.brand}</h1>
      <Input
        placeholder="Search by model or product line..."
        className="mb-4"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {!selectedLine ? (
        <div className="grid gap-4">
          {filteredLines.map((line, index) => (
            <Card key={index} onClick={() => setSelectedLine(line)} className="cursor-pointer hover:shadow-md">
              <CardContent className="p-4">
                <h2 className="text-lg font-semibold">{line.name}</h2>
                <p>{line.models.length} models</p>
              </CardContent>
            </Card>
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
              .filter((model) =>
                model.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                selectedLine.name.toLowerCase().includes(searchTerm.toLowerCase())
              )
              .map((model, i) => (
                <Card key={i} className="">
                  <CardContent className="p-4">
                    <h3 className="font-medium text-lg">{model.name}</h3>
                    <p>Voltage: {model.voltage}</p>
                    <p>Phase: {model.phase}</p>
                    <p>SEER: {model.seer}</p>
                  </CardContent>
                </Card>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
