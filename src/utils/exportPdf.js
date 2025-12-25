import html2pdf from "html2pdf.js";

export const exportToPDF = (elementId, filename = "fitness-plan.pdf") => {
  const element = document.getElementById(elementId);

  const options = {
    margin: 0.5,
    filename,
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: { scale: 2 },
    jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
  };

  html2pdf().set(options).from(element).save();
};
