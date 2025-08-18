
import Uploader from "@/components/UploadForm";
import Link from "next/link";


export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center h-screen">
      Home Page
      <div className="flex flex-col gap-4">
        <span>
          <Link href="/login" className="text-sm text-blue-600 hover:underline">
            Login
          </Link>
        </span>
        <span>
          <Link href="/register" className="text-sm text-blue-600 hover:underline">
            Register
          </Link>
        </span>
        <Uploader />
      </div>
    </div>
  );
}
