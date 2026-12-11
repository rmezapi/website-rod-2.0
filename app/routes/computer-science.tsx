import { useRef } from "react";
import { json, type HeadersFunction, type MetaFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import Papa from "papaparse";
import { fetchSheetCsv, PROJECTS_SHEET_URL, SHEET_CACHE_HEADERS } from "~/lib/sheets.server";

/** One row of the projects sheet; the column names are the sheet's header row. */
type Project = {
  id: string;
  project_name: string;
  dates: string;
  description: string;
  description_2: string;
  image_link: string;
  github_link?: string;
  huggingface_link?: string;
  web_link?: string;
};

export async function loader() {
  const csv = await fetchSheetCsv(PROJECTS_SHEET_URL);
  const projects = Papa.parse<Project>(csv, { header: true, skipEmptyLines: true }).data;
  return json({ projects }, { headers: SHEET_CACHE_HEADERS });
}

export const headers: HeadersFunction = ({ loaderHeaders }) => loaderHeaders;

export const meta: MetaFunction = () => [{ title: "computer science | rodrigo meza pineda" }];

const paragraphClass = "text-md text-justify md:max-w-[70%] max-w-[95%]";

export default function ComputerScience() {
  const { projects } = useLoaderData<typeof loader>();
  const projectsRef = useRef<HTMLDivElement>(null);

  return (
    <div className="flex flex-col items-center">
      <button
        className="fixed bottom-4 right-4 rounded-full bg-black/50 p-3 text-white shadow-lg transition hover:bg-black/70"
        type="button"
        onClick={() => projectsRef.current?.scrollIntoView({ behavior: "smooth" })}
      >
        more ↓
      </button>

      <div className="mx-12 mb-12 flex w-11/12 flex-col items-center justify-start space-y-6">
        <h1 className="mt-10 text-2xl font-bold">background</h1>
        <p className={paragraphClass}>
          Attending the University of North Carolina at Chapel Hill not only allowed me to pursue my dream career but also exposed me to the diverse paths and opportunities available with a degree in Computer Science. Early in my time at Carolina, I discovered Artificial Intelligence (AI) and Machine Learning (ML), which ignited my passion for computer science. Before committing to AI and ML, I explored designing databases for a few years with Dr. Andy Lang and Dr. Aaron Delgaty. I also took courses in Object Oriented Programming, Computer Organization, and Modern Web Programming.
        </p>
        <p className={paragraphClass}>
          As I progressed in my studies, I encountered attention-based transformers and their potential to revolutionize our interaction with technology. This discovery highlighted the continuous growth and evolution in computer science, inspiring me about the role I could play in its future. Alongside my major in Computer Science, I pursued a minor in Statistics, driven by my passion for data manipulation, understanding, and modeling.
        </p>
        <p className={paragraphClass}>
          This passion translated directly into my role at CareYaya, where I led the development of AI solutions, including speech classification systems and LLM implementations through strategic prompt engineering and software development. I architected full-stack web applications using Remix/React while leveraging data analysis tools to drive business decisions, allowing me to combine my interests in AI, software development, and data science in meaningful ways. More on my time at CareYaya below.
        </p>
        <p className={paragraphClass}>
          During my time at UNC and CareYaya Health Technologies, I learned to code in a variety of languages, including but not limited to C, Python, Java, MATLAB, R, and SQL. I am passionate about learning new programming languages and discovering innovative ways to interact with computers to create both art and functionality. I view coding as an art form, with computers as my medium, and I am excited to further cultivate my own coding style and collaborate in groundbreaking projects.
        </p>
        <a
          className="!mt-12 bg-gray-600 px-3 py-2 text-white transition hover:bg-gray-700"
          href="https://github.com/rmezapi"
          target="_blank"
          rel="noreferrer"
        >
          Follow my GitHub!
        </a>
      </div>

      <div className="my-8 h-[2px] w-[70%] bg-gray-300" />

      <div ref={projectsRef}>
        <h1 className="text-center text-2xl font-bold">projects and experience</h1>
        {projects.map((project) => (
          <div
            key={project.id}
            className="container mx-auto my-8 flex w-[90%] flex-col items-center gap-10 bg-gray-100 p-4 px-2 text-center md:flex-row"
          >
            <div className="flex w-full flex-col items-center gap-2 md:w-[20%]">
              <img src={project.image_link} alt={project.project_name} loading="lazy" className="h-48 object-cover" />
              <h2 className="pt-2 text-lg font-bold">{project.project_name}</h2>
              <p className="text-sm text-gray-500">{project.dates}</p>
            </div>
            <div className="flex max-w-full flex-col items-center gap-6 md:w-[65%]">
              <p className="max-w-[90%] text-justify text-sm">{project.description}</p>
              <p className="max-w-[90%] text-justify text-sm">{project.description_2}</p>
            </div>
            <div className="flex w-full flex-row items-center justify-center gap-3 md:w-[15%] md:flex-col">
              <ProjectLink href={project.github_link} label="github" color="bg-gray-400" />
              <ProjectLink href={project.huggingface_link} label="huggingface" color="bg-gray-600" />
              <ProjectLink href={project.web_link} label="web" color="bg-gray-500" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectLink({ href, label, color }: { href?: string; label: string; color: string }) {
  if (!href) return null;
  return (
    <a href={href} target="_blank" rel="noreferrer" className={`${color} mt-2 px-3 py-2 text-white transition hover:bg-gray-700`}>
      {label}
    </a>
  );
}
