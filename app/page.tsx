import Image from "next/image";
import DownloadButton from "./components/DownloadButton";

export default function Home() {
  return (
    <div>
      <main>
        <Image
          src="/next.svg"
          alt="Next.js logo"
          width={180}
          height={38}
          priority
        />
        <div style={{ marginBottom: '2rem' }}>
          <DownloadButton />
        </div>
      </main>
    </div>
  );
}
