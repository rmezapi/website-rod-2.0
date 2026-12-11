import type { MetaFunction } from "@remix-run/node";
import { FaFileDownload } from "react-icons/fa";

export const meta: MetaFunction = () => [{ title: "resume | rodrigo meza pineda" }];

// Each link is a Google Drive file shared as "anyone with the link"; the
// `uc?export=download` form makes Drive send it as a download.
const resumes = [
  { title: "Machine Learning", fileId: "1T4CU47P3jS9iBB8vROXz-5Ajspe4iX84", card: "bg-gray-400", button: "bg-gray-600/50" },
  { title: "Data Science", fileId: "1x6DpT9u6t1vxP6OjljdyC38yq4UdL8MW", card: "bg-gray-600", button: "bg-gray-800/50" },
  { title: "Software Engineering", fileId: "1od2vZVKyonxdlnAZXLzhdP3ar4lTngdR", card: "bg-gray-800", button: "bg-gray-400/50" },
];

export default function Resume() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-start py-12">
      <h1 className="mb-8 text-center text-3xl font-bold">Download My Resume</h1>
      <div className="flex w-full flex-col items-center justify-center md:w-auto md:flex-row md:space-x-4">
        {resumes.map(({ title, fileId, card, button }) => (
          <div key={title} className={`${card} mx-2 mb-4 flex h-40 w-10/12 flex-col justify-between p-6 shadow-md md:mb-0 md:min-w-[40%]`}>
            <h2 className="mb-4 text-center text-xl font-semibold text-white">{title}</h2>
            <a
              href={`https://drive.google.com/uc?export=download&id=${fileId}`}
              className={`${button} flex w-full items-center justify-center px-4 py-2 text-white`}
            >
              <FaFileDownload className="mr-2" />
              Download
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
