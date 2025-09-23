import Image from "next/image";
import DownloadButton from "./components/DownloadButton";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
      <main className="max-w-2xl mx-auto text-center px-4">
        <div className="mb-8">
          <Image
            src="/icon.png"
            alt="Layered Release"
            width={120}
            height={120}
            priority
            className="mx-auto mb-6 rounded-2xl shadow-lg"
          />
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Layered Release
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            최신 릴리즈를 쉽고 빠르게 다운로드하세요
          </p>
        </div>

        <DownloadButton />

        <div className="mt-12 text-sm text-gray-500">
          <p>macOS 10.15 이상 지원</p>
        </div>
      </main>
    </div>
  );
}
