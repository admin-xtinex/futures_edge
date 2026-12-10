"use client";
export default function CertificatesPage() {
  const download = () => {
    const blob = new Blob(["XORA FUTURES EDGE\nCourse Completion Certificate\nXTINEX"], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "XORA-Certificate.txt";
    a.click();
  };
  return (
    <div className="max-w-3xl mx-auto p-6 md:p-10 text-center">
      <h1 className="text-2xl font-semibold mb-6">Certificates</h1>
      <div className="border border-border rounded-2xl p-8">
        <div className="text-yellow text-sm mb-2">XTINEX</div>
        <h2 className="text-xl font-semibold mb-4">XORA FUTURES EDGE</h2>
        <button onClick={download} className="px-6 py-2.5 rounded-full bg-yellow text-background text-sm font-medium">Download Certificate</button>
      </div>
    </div>
  );
}
