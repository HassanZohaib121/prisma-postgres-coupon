import { getUserFromSession } from "@/actions/auth";
import { redirect } from "next/navigation";

export default async function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
    const { session } = await getUserFromSession()
    if (!session) {
     redirect("/login");
    }
    if (session.user.role !== "admin") {
      return (
        <main className="min-h-screen bg-background">
          <p>You do not have permission to view this page</p>
        </main>
      );
    }
  return (
    <main className="min-h-screen bg-background">
      {children}
    </main>
  );
}
