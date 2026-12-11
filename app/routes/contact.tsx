import type { MetaFunction } from "@remix-run/node";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

export const meta: MetaFunction = () => [{ title: "contact | rodrigo meza pineda" }];

const links = [
  { href: "mailto:rodrigo.meza.pineda@outlook.com", label: "Email", Icon: FaEnvelope, card: "bg-gray-400", icon: "text-gray-800 hover:text-blue-500" },
  { href: "https://www.linkedin.com/in/rodrigo-meza-pineda/", label: "LinkedIn", Icon: FaLinkedin, card: "bg-gray-800", icon: "text-white" },
  { href: "https://github.com/rmezapi", label: "GitHub", Icon: FaGithub, card: "bg-gray-400", icon: "text-gray-800 hover:text-gray-900" },
];

export default function Contact() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100">
      <h1 className="mb-8 text-4xl font-bold">Get in touch!</h1>
      <div className="flex w-full flex-col items-center justify-center md:w-auto md:flex-row md:space-x-4">
        {links.map(({ href, label, Icon, card, icon }) => (
          <div key={label} className={`${card} mx-2 mb-4 flex w-10/12 flex-col items-center justify-center p-6 shadow-md md:mb-0 md:min-w-[40%]`}>
            <a href={href} target="_blank" rel="noreferrer" aria-label={label} className={`text-2xl transition ${icon}`}>
              <Icon />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
