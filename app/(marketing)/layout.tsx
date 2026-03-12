import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-slate-950 text-slate-100">
      <Navbar />
      <div className="relative">
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-24 left-1/2 h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.22),rgba(2,6,23,0)_60%)] blur-2xl" />
          <div className="absolute top-[420px] -left-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.22),rgba(2,6,23,0)_60%)] blur-2xl" />
          <div className="absolute top-[780px] -right-40 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.14),rgba(2,6,23,0)_60%)] blur-2xl" />
        </div>
        {children}
      </div>
      <Footer />
    </div>
  );
}

