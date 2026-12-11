import { json, type HeadersFunction, type LoaderFunctionArgs, type MetaFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import ImageGallery from "~/components/ImageGallery";
import { findGallery } from "~/data/galleries";
import { fetchImageList, SHEET_CACHE_HEADERS } from "~/lib/sheets.server";

// One photo collection, e.g. /arts/film/road-cycling. Text comes from
// ~/data/galleries, photos from that collection's Google Sheet.

export async function loader({ params }: LoaderFunctionArgs) {
  const gallery = findGallery(params.medium, params.slug);
  if (!gallery) throw new Response("Not found", { status: 404 });

  const { sheetUrl, ...text } = gallery;
  const images = await fetchImageList(sheetUrl);
  return json({ ...text, images }, { headers: SHEET_CACHE_HEADERS });
}

export const headers: HeadersFunction = ({ loaderHeaders }) => loaderHeaders;

export const meta: MetaFunction<typeof loader> = ({ data }) => [
  { title: data ? `${data.title} | rodrigo meza pineda` : "rodrigo meza pineda" },
  { name: "description", content: data?.description[0] ?? data?.title },
];

export default function GalleryPage() {
  const { title, subtitle, description, images } = useLoaderData<typeof loader>();

  return (
    <div className="min-h-screen pb-6">
      <h1 className="mt-4 text-center text-2xl font-bold">{title}</h1>
      <h3 className="text-center text-lg italic text-gray-500">{subtitle}</h3>
      <div className="mx-auto my-6 w-[80%] space-y-6 text-center">
        {description.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <ImageGallery images={images} title={title} />
    </div>
  );
}
