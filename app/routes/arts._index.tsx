import { Link } from "@remix-run/react";
import type { MetaFunction } from "@remix-run/node";
import { cloudinary } from "~/lib/cloudinary";

export const meta: MetaFunction = () => [{ title: "arts | rodrigo meza pineda" }];

const sections = [
  {
    to: "film",
    label: "Film Photography",
    cover: "https://res.cloudinary.com/dxewrioco/image/upload/v1717800130/rod-website-images/film/road/daa5idg5mm0r77osxsko.png",
  },
  {
    to: "digital",
    label: "Digital Photography",
    cover: "https://res.cloudinary.com/dxewrioco/image/upload/v1717800096/rod-website-images/digital/climbing/ghovwne9tkyqwe9bmbyv.png",
  },
];

export default function Arts() {
  return (
    <div className="flex h-screen flex-col items-center md:flex-row">
      {sections.map(({ to, label, cover }) => (
        <Link
          key={to}
          to={to}
          prefetch="intent"
          className="group flex h-1/2 w-full flex-col items-center justify-center bg-cover bg-center p-8 md:h-full md:w-1/2"
          style={{ backgroundImage: `url('${cloudinary(cover, 1600)}')` }}
        >
          <h2 className="bg-white/50 p-4 text-center text-xl text-gray-800 group-hover:bg-black/50 group-hover:text-white">
            {label}
          </h2>
        </Link>
      ))}
    </div>
  );
}
