import Image from "next/image";

export default function HeroSection() {
  return (
    <div className="flex flex-col justify-between py-4 px-3">
      <span className="text-3xl text-emerald-700 flex flex-col font-bold px-6"><p>I'm Michael, a</p><p>Full Stack Developer</p></span>
      <Image src="/IMG_0113.JPEG" className="rounded-xl" width={350} height={50} alt="Profile"></Image>
    </div>
  );
}
