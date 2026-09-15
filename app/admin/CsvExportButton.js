"use client";

function toCsvValue(value) {
  const str = value === null || value === undefined ? "" : String(value);
  if (/[",\n;]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export default function CsvExportButton({ rows, columns, filename, className, label = "CSV Olarak İndir" }) {
  function handleExport() {
    const header = columns.map((col) => toCsvValue(col.label)).join(",");
    const lines = rows.map((row) => columns.map((col) => toCsvValue(row[col.key])).join(","));
    const csv = [header, ...lines].join("\r\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  return (
    <button type="button" onClick={handleExport} className={className} disabled={rows.length === 0}>
      {label}
    </button>
  );
}
