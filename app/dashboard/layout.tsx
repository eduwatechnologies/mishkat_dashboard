import DashboardNav from "@/components/DashboardNav";
import MobileDashboardNav from "@/components/MobileDashboardNav";

export default function DashboardLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <DashboardNav />
      <MobileDashboardNav />
      <main className="min-h-screen lg:ml-[250px]">{children}</main>
    </div>
  );
}
