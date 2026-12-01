"use client";

// Opens the browser's print dialog, where the résumé can be saved as a PDF.
export default function PrintButton() {
  return (
    <button className="btn secondary" type="button" onClick={() => window.print()}>
      Save as PDF
    </button>
  );
}
