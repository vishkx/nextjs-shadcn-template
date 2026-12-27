import {
  dependencies,
  devDependencies,
  packageManager,
} from "../../package.json";

const version = (range: string) => range.replace(/^\D*/, "");

export type StackItem = {
  name: string;
  role: string;
  version?: string;
  icon: string;
  /** Lightens logos that would be too dark in the dark theme */
  adapt?: boolean;
  href: string;
};

export const stack: StackItem[] = [
  {
    name: "Next.js",
    role: "Pages, API routes and build",
    version: version(dependencies.next),
    icon: "/stack/nextjs.svg",
    adapt: true,
    href: "https://nextjs.org",
  },
  {
    name: "React",
    role: "User interface",
    version: version(dependencies.react),
    icon: "/stack/react.svg",
    href: "https://react.dev",
  },
  {
    name: "TypeScript",
    role: "Type checks",
    version: version(devDependencies.typescript),
    icon: "/stack/typescript.svg",
    href: "https://www.typescriptlang.org",
  },
  {
    name: "TanStack Query",
    role: "Requests and caching",
    version: version(dependencies["@tanstack/react-query"]),
    icon: "/stack/tanstack-query.svg",
    href: "https://tanstack.com/query",
  },
  {
    name: "Tailwind CSS",
    role: "Styling",
    version: version(devDependencies.tailwindcss),
    icon: "/stack/tailwindcss.svg",
    href: "https://tailwindcss.com",
  },
  {
    name: "shadcn/ui",
    role: "Components you can edit",
    icon: "/stack/shadcn.svg",
    adapt: true,
    href: "https://ui.shadcn.com",
  },
  {
    name: "Lucide",
    role: "Icons",
    version: version(dependencies["lucide-react"]),
    icon: "/stack/lucide.svg",
    href: "https://lucide.dev",
  },
  {
    name: "Bun",
    role: "Packages and tests",
    version: version(packageManager),
    icon: "/stack/bun.svg",
    href: "https://bun.com",
  },
];
