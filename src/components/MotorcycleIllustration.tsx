import Image from "next/image";

export default function MotorcycleIllustration() {
  return (
    <Image
      className="motorcycle-art"
      src="/images/motorcycle-reference.webp"
      alt="Orange-and-purple sport motorcycle in side profile"
      width={310}
      height={180}
      unoptimized
      priority
    />
  );
}
