// import BackToTop from "@/components/BackToTop";
// import { Navbar } from '@/components/navbar'
// import Loading from "@/components/Loading";
// import { Suspense } from "react";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // <Suspense fallback={<Loading />}>
    //       <Navbar />
        <main className="min-h-screen flex justify-center items-center bg-gray-50">
          {children}
        </main>
    //     <BackToTop />
    // </Suspense>
  )
}
