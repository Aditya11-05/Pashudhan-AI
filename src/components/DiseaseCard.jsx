import React from "react";

const DiseaseCard = ({ disease }) => {
  return (
    <div className="bg-white border border-border rounded-xl p-5 shadow hover:shadow-lg transition">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-semibold text-foreground">{disease.name}</h3>
        <span
          className={`text-xs px-2 py-1 rounded-full ${
            disease.risk === "High"
              ? "bg-red-100 text-red-700"
              : disease.risk === "Medium"
              ? "bg-yellow-100 text-yellow-700"
              : "bg-green-100 text-green-700"
          }`}
        >
          {disease.risk}
        </span>
      </div>

      <p className="text-sm text-muted-foreground mb-2">
        <strong>Category:</strong> {disease.category}
      </p>

      <p className="text-sm text-muted-foreground mb-2">
        <strong>Symptoms:</strong> {disease.symptoms.join(", ")}
      </p>

      <p className="text-sm text-muted-foreground">
        <strong>Prevention:</strong> {disease.prevention}
      </p>
    </div>
  );
};

export default DiseaseCard;
