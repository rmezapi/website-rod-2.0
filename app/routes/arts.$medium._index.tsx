import { Link, useParams } from "@remix-run/react";
import type { LoaderFunctionArgs, MetaFunction } from "@remix-run/node";
import { galleries, isMedium } from "~/data/galleries";
import { cloudinary } from "~/lib/cloudinary";

// /arts/film and /arts/digital: a grid of tiles, one per collection.

export function loader({ params }: LoaderFunctionArgs) {
  if (!isMedium(params.medium)) throw new Response("Not found", { status: 404 });
  return null;
}

export const meta: MetaFunction = ({ params }) => [
  { title: `${params.medium} photography | rodrigo meza pineda` },
];

export default function MediumIndex() {
  const { medium } = useParams();
  if (!isMedium(medium)) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3">
      {galleries[medium].map((gallery) => (
        <Link
          key={gallery.slug}
          to={gallery.slug}
          prefetch="intent"
          className="group flex min-h-[300px] items-center justify-center bg-cover bg-center text-center"
          style={{ backgroundImage: `url('${cloudinary(gallery.cover, 1200)}')` }}
        >
          <h2 className="bg-white/50 px-4 py-2 text-[#242424] group-hover:bg-black/50 group-hover:text-white">
            {gallery.label}
          </h2>
        </Link>
      ))}
    </div>
  );
}
