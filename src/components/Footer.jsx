import { Camera, Globe2, Video } from "lucide-react";

export default function Footer() {
  const socialLinks = [
    {
      label: "Instagram",
      href: "#",
      icon: Camera,
    },
    {
      label: "YouTube",
      href: "#",
      icon: Video,
    },
    {
      label: "Website",
      href: "#",
      icon: Globe2,
    },
  ];

  return (
    <footer className="border-t border-violet-100 bg-white px-5 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        <div>
          <div className="text-2xl font-black tracking-[0.18em] text-violet-950">
            NMBK
          </div>

          <p className="mt-1 text-sm text-slate-500">
            Technology • Creativity • Culture
          </p>
        </div>

        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} NMBK. All rights reserved.
        </p>

        <div className="flex gap-3">
          {socialLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="grid h-10 w-10 place-items-center rounded-full bg-violet-50 text-violet-700 transition hover:bg-violet-700 hover:text-white"
            >
              <Icon size={19} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}