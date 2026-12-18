import type { SVGProps } from "react";

export function BrandLogoMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <rect width="36" height="36" rx="10" fill="#142B59" />
      <path
        d="M11 9.5H19.8C23.3 9.5 25.6 11.6 25.6 14.8C25.6 17.2 24.1 19 21.8 19.7L26.2 26.5H21.2L17.4 20.3H15.2V26.5H11V9.5ZM15.2 13.1V16.8H19.2C20.6 16.8 21.4 16 21.4 14.95C21.4 13.85 20.6 13.1 19.2 13.1H15.2Z"
        fill="white"
      />
      <circle cx="25.5" cy="10.5" r="2.2" fill="#4E86F7" />
    </svg>
  );
}

export function GitHubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

export function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export function TechLogo({ name }: { name: string }) {
  switch (name) {
    case "HTML":
      return (
        <svg viewBox="0 0 36 36" className="h-10 w-10" fill="none" aria-hidden="true">
          <path d="M6 4.5L8.2 29.2L18 32L27.8 29.2L30 4.5H6Z" fill="#E34F26" />
          <path d="M18 6.5V29.8L25.9 27.6L27.7 6.5H18Z" fill="#EF652A" />
          <path
            d="M18 14.5H13.4L13.1 11.2H18V8.1H9.8L10.6 17.6H18V14.5ZM18 23.1L14.5 22.1L14.3 19.6H11.2L11.6 24.5L18 26.3V23.1Z"
            fill="#EBEBEB"
          />
          <path
            d="M18 14.5V17.6H22.2L21.8 22.1L18 23.1V26.3L24.4 24.5L25.2 14.5H18ZM18 8.1V11.2H25.5L25.8 8.1H18Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "CSS":
      return (
        <svg viewBox="0 0 36 36" className="h-10 w-10" fill="none" aria-hidden="true">
          <path d="M6 4.5L8.2 29.2L18 32L27.8 29.2L30 4.5H6Z" fill="#1572B6" />
          <path d="M18 6.5V29.8L25.9 27.6L27.7 6.5H18Z" fill="#33A9DC" />
          <path
            d="M18 14.5H10.9L11.2 17.6H18V14.5ZM18 8.1H10.3L10.6 11.2H18V8.1ZM18 26.3V23.1L14.5 22.1L14.3 19.6H11.2L11.6 24.5L18 26.3Z"
            fill="#EBEBEB"
          />
          <path
            d="M22.2 17.6L21.8 22.1L18 23.1V26.3L24.4 24.5L25.5 11.2L25.8 8.1H18V11.2H22.5L22.2 14.5H18V17.6H22.2Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case "JavaScript":
      return (
        <svg viewBox="0 0 36 36" className="h-10 w-10" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="28" height="28" rx="6" fill="#F7DF1E" />
          <path
            d="M15.8 25.8C15.8 27.9 14.5 29.1 12.2 29.1C10.5 29.1 9.5 28.2 8.9 27.1L11.1 25.8C11.5 26.5 11.9 26.9 12.6 26.9C13.2 26.9 13.6 26.6 13.6 25.5V16.8H16.2V25.8H15.8ZM23.5 29.1C20.9 29.1 19.3 27.9 18.5 26.3L20.7 25C21.3 26 22 26.7 23.4 26.7C24.5 26.7 25.2 26.1 25.2 25.3C25.2 24.4 24.5 24 23.1 23.4L22.3 23C20.2 22.1 18.8 21 18.8 18.7C18.8 16.5 20.5 14.9 23.1 14.9C25 14.9 26.3 15.6 27.2 17.1L25.1 18.4C24.6 17.6 24 17.2 23.1 17.2C22.2 17.2 21.6 17.7 21.6 18.5C21.6 19.4 22.2 19.8 23.6 20.4L24.4 20.7C26.9 21.8 28.2 22.9 28.2 25.3C28.2 27.9 26.2 29.1 23.5 29.1Z"
            fill="#17233F"
          />
        </svg>
      );
    case "React":
      return (
        <svg viewBox="0 0 36 36" className="h-10 w-10" fill="none" aria-hidden="true">
          <circle cx="18" cy="18" r="2.7" fill="#00B4D8" />
          <ellipse cx="18" cy="18" rx="13" ry="5.2" stroke="#00B4D8" strokeWidth="1.9" />
          <ellipse
            cx="18"
            cy="18"
            rx="13"
            ry="5.2"
            transform="rotate(60 18 18)"
            stroke="#00B4D8"
            strokeWidth="1.9"
          />
          <ellipse
            cx="18"
            cy="18"
            rx="13"
            ry="5.2"
            transform="rotate(120 18 18)"
            stroke="#00B4D8"
            strokeWidth="1.9"
          />
        </svg>
      );
    case "Next.js":
      return (
        <svg viewBox="0 0 36 36" className="h-10 w-10" fill="none" aria-hidden="true">
          <circle
            cx="18"
            cy="18"
            r="14"
            className="fill-[#142B59] dark:fill-[#E8F0FF]"
          />
          <path
            d="M13 24V12.5L24.2 26.9C25.3 26.1 26.2 25.1 26.9 23.9L15.4 10H12.5V24H13Z"
            className="fill-white dark:fill-[#0E1F42]"
          />
          <rect
            x="22"
            y="12"
            width="2.4"
            height="9"
            rx="1"
            className="fill-white dark:fill-[#0E1F42]"
          />
        </svg>
      );
    case "Tailwind CSS":
      return (
        <svg viewBox="0 0 36 36" className="h-10 w-10" fill="none" aria-hidden="true">
          <path
            d="M18 10.5C14.2 10.5 11.8 12.4 10.8 16.2C12.2 14.3 13.9 13.6 15.8 14.1C16.9 14.4 17.7 15.2 18.6 16.1C20 17.5 21.6 19.2 25.2 19.2C29 19.2 31.4 17.3 32.4 13.5C31 15.4 29.3 16.1 27.4 15.6C26.3 15.3 25.5 14.5 24.6 13.6C23.2 12.2 21.6 10.5 18 10.5ZM10.8 19.2C7 19.2 4.6 21.1 3.6 24.9C5 23 6.7 22.3 8.6 22.8C9.7 23.1 10.5 23.9 11.4 24.8C12.8 26.2 14.4 27.9 18 27.9C21.8 27.9 24.2 26 25.2 22.2C23.8 24.1 22.1 24.8 20.2 24.3C19.1 24 18.3 23.2 17.4 22.3C16 20.9 14.4 19.2 10.8 19.2Z"
            fill="#06B6D4"
          />
        </svg>
      );
    case "MySQL":
      return (
        <svg viewBox="0 0 36 36" className="h-10 w-10" fill="none" aria-hidden="true">
          <ellipse cx="18" cy="10.5" rx="10.5" ry="4.5" fill="#285BC7" />
          <path
            d="M7.5 10.5V18C7.5 20.5 12.2 22.5 18 22.5C23.8 22.5 28.5 20.5 28.5 18V10.5"
            stroke="#285BC7"
            strokeWidth="2.2"
          />
          <path
            d="M7.5 18V25.5C7.5 28 12.2 30 18 30C23.8 30 28.5 28 28.5 25.5V18"
            stroke="#00758F"
            strokeWidth="2.2"
          />
          <circle cx="24" cy="10.5" r="1.4" fill="#F29111" />
        </svg>
      );
    case "Git":
      return (
        <svg viewBox="0 0 36 36" className="h-10 w-10" fill="none" aria-hidden="true">
          <rect
            x="18"
            y="4"
            width="19.8"
            height="19.8"
            rx="3.5"
            transform="rotate(45 18 4)"
            fill="#F05032"
          />
          <path
            d="M15 11L18 14M18 14V23M18 14L22.5 18.5"
            stroke="white"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="18" cy="14" r="2.2" fill="white" />
          <circle cx="18" cy="23" r="2.2" fill="white" />
          <circle cx="22.5" cy="18.5" r="2.2" fill="white" />
        </svg>
      );
    case "GitHub":
      return <GitHubIcon className="h-10 w-10 text-[#142B59] dark:text-[#F1F5FF]" />;
    case "VS Code":
      return (
        <svg viewBox="0 0 36 36" className="h-10 w-10" fill="none" aria-hidden="true">
          <path d="M25.5 5.5L31 8.2V27.8L25.5 30.5L12.5 18L25.5 5.5Z" fill="#007ACC" />
          <path d="M25.5 5.5L13 18L7.2 13.4L5 14.8V21.2L7.2 22.6L13 18L25.5 30.5V5.5Z" fill="#1F9CF0" />
          <path d="M25.5 11.8L17.5 18L25.5 24.2V11.8Z" fill="#FFFFFF" />
        </svg>
      );
    case "Figma":
      return (
        <svg viewBox="0 0 36 36" className="h-10 w-10" fill="none" aria-hidden="true">
          <path d="M12.5 6H18V14H12.5C10.3 14 8.5 12.2 8.5 10C8.5 7.8 10.3 6 12.5 6Z" fill="#F24E1E" />
          <path d="M18 6H23.5C25.7 6 27.5 7.8 27.5 10C27.5 12.2 25.7 14 23.5 14H18V6Z" fill="#FF7262" />
          <path d="M12.5 14H18V22H12.5C10.3 22 8.5 20.2 8.5 18C8.5 15.8 10.3 14 12.5 14Z" fill="#A259FF" />
          <circle cx="22" cy="18" r="4" fill="#1ABCFE" />
          <path d="M12.5 22H18V26C18 28.2 16.2 30 14 30C11.8 30 10 28.2 10 26C10 23.8 11.1 22 12.5 22Z" fill="#0ACF83" />
        </svg>
      );
    default:
      return (
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF4FF] text-sm font-bold text-[#285BC7]">
          {name.slice(0, 2).toUpperCase()}
        </div>
      );
  }
}
