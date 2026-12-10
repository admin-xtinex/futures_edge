import Link from "next/link";

export default function Home() {
  return (
    <div className="px-6 py-20">
      <div className="max-w-3xl mx-auto">
        <div className="text-[#3ECBFF] text-sm font-medium mb-4">XTINEX · XORA FUTURES EDGE</div>
        <h1 className="text-5xl font-semibold tracking-tight">Trading, <span className="text-[#3ECBFF]">Simplified.</span></h1>
        <p className="mt-5 text-lg text-[#B4BCCB] max-w-lg">Learn the essentials of cryptocurrency Futures trading and discover how AI-assisted market analysis can simplify your trading workflow.</p>
        <div className="mt-8 flex gap-3">
          <Link href="/curriculum" className="px-6 py-3 rounded-full bg-[#3ECBFF] text-[#02030A] font-medium">Explore Courses</Link>
          <Link href="/pricing" className="px-6 py-3 rounded-full border border-white/20">View Pricing</Link>
        </div>
      </div>
    </div>
  );
}
