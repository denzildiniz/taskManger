import Navbar from "@/components/Navbar";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-page-bg)]">

      {/* Navbar full width */}
      <Navbar />

      {/* Page content container */}
      <main className="flex-1 flex justify-center px-4 sm:px-6 lg:px-8 py-6">

        <div className="w-full max-w-[1440px]">

          {children}

        </div>

      </main>
    </div>
  );
}
