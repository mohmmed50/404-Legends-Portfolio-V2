import Image from "next/image";

/** The 404 mark as a quiet backdrop behind the headline. */
export function HeroMark() {
  return (
    <Image
      src="/brand/mark.svg"
      alt=""
      width={640}
      height={640}
      priority
      className="pointer-events-none absolute -bottom-32 -start-24 h-[24rem] w-[24rem] opacity-[0.14] lg:h-[40rem] lg:w-[40rem]"
    />
  );
}
