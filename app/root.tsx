import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useRouteError,
} from "@remix-run/react";
import type { LinksFunction } from "@remix-run/node";
import stylesheet from "~/tailwind.css?url";
import NavBar from "~/components/NavBar";
import Footer from "~/components/Footer";

export const links: LinksFunction = () => [{ rel: "stylesheet", href: stylesheet }];

// Wraps every page, including the error page below, so the nav and footer always show.
export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        <NavBar />
        {children}
        <Footer />
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary() {
  const error = useRouteError();
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  if (!notFound) console.error(error);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-2 p-8 text-center">
      <h1 className="text-3xl font-bold">{notFound ? "page not found" : "something went wrong"}</h1>
      <p className="text-gray-500">
        {notFound ? "that page doesn't exist." : "please try again in a moment."}
      </p>
    </div>
  );
}
