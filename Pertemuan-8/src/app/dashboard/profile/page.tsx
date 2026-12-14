import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { logoutAction } from "@/actions/auth";

// Halaman ini membaca cookie sesi (runtime data) sehingga tidak di-prerender statis.
export const instant = false;

export default async function ProfilePage() {
  const cookieStore = await cookies();
  const sessionCookie = cookieStore.get("praktikum_session");
  if (!sessionCookie) redirect("/login");

  let userData: {
    id: number;
    name: string;
    nim?: string | null;
    email: string;
    role: string;
  };
  try {
    userData = JSON.parse(sessionCookie.value);
  } catch {
    redirect("/login");
  }

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-sm border border-slate-200 p-8">
        <div className="flex items-center justify-between border-b border-slate-200 pb-6 mb-6">
          <div>
            <span className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full mb-2">
              HALAMAN PROFIL TERPROTEKSI
            </span>
            <h1 className="text-2xl font-bold text-slate-800">
              Profil Pengguna
            </h1>
          </div>
          <form action={logoutAction}>
            <button
              type="submit"
              className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold px-4 py-2 rounded-lg cursor-pointer"
            >
              Keluar (Logout)
            </button>
          </form>
        </div>

        <div className="bg-slate-50 rounded-lg p-5 border border-slate-200 space-y-2 text-sm text-slate-700">
          <h2 className="font-bold text-base text-slate-800 mb-3">
            Data dari Cookie Session:
          </h2>
          <p>
            <strong>Nama Lengkap:</strong> {userData.name}
          </p>
          <p>
            <strong>NIM:</strong> {userData.nim || "-"}
          </p>
          <p>
            <strong>Email:</strong> {userData.email}
          </p>
          <p>
            <strong>Hak Akses:</strong> {userData.role}
          </p>
        </div>

        <div className="mt-6">
          <Link
            href="/dashboard"
            className="text-blue-600 font-semibold hover:underline text-sm"
          >
            &larr; Kembali ke Dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}
