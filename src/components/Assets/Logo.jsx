import Image from "next/image";
import React from "react";

export default function Logo() {
  return (
    <div className="relative lg:w-[160px] lg:h-[48px] w-[107px] h-8 ">
      <Image
        src="/images/Logo.png"
        alt="website logo"
        fill
        placeholder="blur"
        blurDataURL="/images/Logo.png"
        className="object-cover"
      />
    </div>
  );
}
