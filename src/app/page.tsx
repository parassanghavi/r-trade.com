import Image from "next/image";

export default function Home() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-10 px-5 py-16 text-center">
      <div className="rounded-lg bg-white px-6 py-5">
        <Image
          src="/logo.png"
          alt="R-Trade, Trusted Quality"
          width={213}
          height={52}
          preload
        />
      </div>
      <h1 className="text-4xl leading-tight font-bold text-balance sm:text-6xl">
        Website coming soon
      </h1>
    </main>
  );
}
