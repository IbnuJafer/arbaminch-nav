import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6 max-w-2xl mx-auto mt-20">
      <div className="bg-blue-50 p-4 rounded-full mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12 text-blue-600">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
        </svg>
      </div>

      <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight sm:text-6xl">
        Arba Minch <span className="text-blue-600">Navigation System</span>
      </h1>

      <p className="text-xl text-gray-600 leading-relaxed">
        Find buildings, classrooms, and directions easily across the campus.
      </p>

      <div className="flex gap-4 mt-8">
        <Link href="/map" className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20">
          Start Navigating
        </Link>
        <Link href="/login" className="px-6 py-3 bg-white text-gray-700 font-semibold rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
          Log In
        </Link>
      </div>
    </div>
  );
}
