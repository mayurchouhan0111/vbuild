import React from 'react';
import { motion } from 'framer-motion';
import { framerSpring } from './ScrollReveal';

// Authentic Brand SVG Icons
const NextJsIcon = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
    <mask id="mask0_next" maskUnits="userSpaceOnUse" x="0" y="0" width="180" height="180" style={{ maskType: 'alpha' }}>
      <circle cx="90" cy="90" r="90" fill="black" />
    </mask>
    <g mask="url(#mask0_next)">
      <circle cx="90" cy="90" r="90" fill="#000000" />
      <path d="M149.508 157.438L69.866 54H54V125.97H66.621V69.967L139.756 164.717C143.194 162.527 146.463 160.086 149.508 157.438Z" fill="white" />
      <path d="M115.632 54H127.79V125.97H115.632V54Z" fill="white" />
    </g>
  </svg>
);

const FlutterIcon = () => (
  <svg className="w-4 h-5 shrink-0" viewBox="0 0 16 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9.827 0L0 9.827l3.056 3.056L15.94 0h-6.113zM9.827 10.173l-4.52 4.52 4.52 4.52h6.113l-4.52-4.52 4.52-4.52h-6.113z" fill="#02569B" />
    <path d="M5.307 14.693l2.873 2.873-1.64 1.64L3.667 16.333l1.64-1.64z" fill="#0175C2" />
  </svg>
);

const ReactIcon = () => (
  <svg className="w-5 h-5 shrink-0 text-[#61DAFB]" viewBox="-11.5 -10.23174 23 20.46348" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
    <g stroke="#61DAFB" strokeWidth="1" fill="none">
      <ellipse rx="11" ry="4.2" />
      <ellipse rx="11" ry="4.2" transform="rotate(60)" />
      <ellipse rx="11" ry="4.2" transform="rotate(120)" />
    </g>
  </svg>
);

const OpenAIIcon = () => (
  <svg className="w-5 h-5 shrink-0 text-[#10A37F]" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1683a.071.071 0 0 1 .038.052v5.5826a4.5045 4.5045 0 0 1-4.4945 4.4947zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1683a.0757.0757 0 0 1-.071 0l-4.8303-2.7866A4.504 4.504 0 0 1 2.3408 7.8956zm16.0993 3.8558L12.5973 8.3829l2.0201-1.1635a.0804.0804 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.4021-.6863zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.0066 9.2298V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.5802 4.6738zM8.3065 12.863l-2.02-1.1635a.0804.0804 0 0 1-.038-.0568V6.0601a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805-4.7736 2.7582a.7948.7948 0 0 0-.3927.6813l-.0094 6.7366zm1.1444-1.3065l2.5484-1.472 2.5484 1.472v2.944l-2.5484 1.472-2.5484-1.472z" />
  </svg>
);

const PythonIcon = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path fill="#3776AB" d="M11.912 0C5.82 0 6.2 2.65 6.2 2.65l.006 2.744h5.81v.823H3.844S0 5.78 0 11.905c0 6.126 3.35 5.918 3.35 5.918h1.999v-2.81s-.108-3.35 3.292-3.35h5.666s3.187.052 3.187-3.136V3.136S17.99 0 11.912 0zm-3.2 1.838a1.05 1.05 0 1 1 0 2.1 1.05 1.05 0 0 1 0-2.1z" />
    <path fill="#FFD43B" d="M12.088 24c6.092 0 5.712-2.65 5.712-2.65l-.006-2.744h-5.81v-.823h8.172S24 18.22 24 12.095c0-6.126-3.35-5.918-3.35-5.918h-1.999v2.81s.108 3.35-3.292 3.35H9.693s-3.187-.052-3.187 3.136v5.387S6.01 24 12.088 24zm3.2-1.838a1.05 1.05 0 1 1 0-2.1 1.05 1.05 0 0 1 0 2.1z" />
  </svg>
);

const TypeScriptIcon = () => (
  <svg className="w-5 h-5 shrink-0 rounded-[3px]" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <rect width="24" height="24" rx="3" fill="#3178C6" />
    <path fill="#FFF" d="M11.75 14.85c-.27.84-.79 1.48-1.55 1.93-.76.45-1.7.67-2.83.67-1.07 0-1.97-.21-2.7-.62a4.42 4.42 0 0 1-1.78-1.77c-.43-.77-.66-1.68-.68-2.73h2.39c.04.83.28 1.48.74 1.94.46.46 1.13.7 2.01.7.74 0 1.34-.17 1.78-.52.44-.35.66-.82.66-1.42 0-.48-.16-.88-.49-1.2-.33-.32-.87-.61-1.63-.88l-1.05-.38c-1.12-.4-1.96-.94-2.52-1.63-.56-.69-.84-1.57-.84-2.64 0-.84.22-1.59.67-2.25.45-.66 1.07-1.17 1.87-1.53.8-.36 1.71-.54 2.74-.54 1.18 0 2.16.24 2.94.73.78.49 1.35 1.14 1.7 1.96.35.82.49 1.73.43 2.73h-2.39c-.03-.73-.24-1.3-.64-1.71-.4-.41-1.03-.62-1.88-.62-.73 0-1.31.17-1.73.51-.42.34-.63.78-.63 1.33 0 .42.15.78.46 1.08.31.3.83.56 1.57.8l1.09.39c1.23.44 2.14 1.02 2.73 1.73.59.71.88 1.63.88 2.76 0 .89-.22 1.69-.67 2.4zM22.8 8.04h-3.41V17.3h-2.5V8.04h-3.41V5.98h9.32v2.06z" />
  </svg>
);

const SupabaseIcon = () => (
  <svg className="w-5 h-5 shrink-0 text-[#3ECF8E]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M13.434 23.573c-.563.66-1.63.242-1.611-.62l.307-14.154H2.433c-.783 0-1.24-.89-.785-1.528L11.566.427c.563-.66 1.63-.242 1.611.62l-.307 14.154h9.697c.783 0 1.24.89.785 1.528l-9.918 6.844z" fill="#3ECF8E" />
  </svg>
);

const AwsIcon = () => (
  <svg className="w-6 h-5 shrink-0 text-[#FF9900]" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12.984 10.978c-.282.163-.63.26-.995.26-.81 0-1.42-.457-1.42-1.315 0-.96.657-1.353 1.48-1.353.35 0 .66.075.935.195v2.213zm1.65-4.22c-.443-.16-.975-.24-1.575-.24-1.47 0-2.73.57-3.435 1.605l1.32.99c.39-.675 1.11-1.02 1.95-1.02.435 0 .84.09 1.11.24.315.18.495.465.495.9v.33c-.345-.09-.795-.15-1.335-.15-2.01 0-3.39 1.05-3.39 2.79 0 1.635 1.185 2.655 2.745 2.655.975 0 1.77-.39 2.235-1.095v.945h1.725V9.453c0-1.605-.705-2.43-1.845-2.695zm-6.285 6.702c-.78 0-1.485-.36-1.92-1.005l-.015.93h-1.68V4.328h1.755v3.87c.45-.63 1.14-.99 1.935-.99 1.725 0 2.91 1.41 2.91 3.12 0 1.74-1.245 3.135-2.985 3.135zm-.315-1.59c.9 0 1.515-.75 1.515-1.56 0-.84-.615-1.575-1.515-1.575-.885 0-1.485.735-1.485 1.575 0 .81.6 1.56 1.485 1.56zm15.63-7.545l-1.335 4.965-1.395-4.965h-1.68l-1.395 4.965-1.335-4.965h-1.875l2.34 7.605h1.74l1.395-4.665 1.41 4.665h1.74l2.34-7.605h-1.95zm.51 11.085c-3.15 1.965-7.395 3.015-11.835 3.015-5.94 0-11.235-2.025-15.285-5.46-.315-.27-.045-.63.33-.42 4.02 2.31 8.895 3.69 13.92 3.69 4.14 0 8.19-.945 11.88-2.685.585-.285 1.05.345.99.86zm1.26-1.56c-.36-.45-2.37-.21-3.27-.105-.27.03-.315-.21-.075-.375 1.56-1.095 4.11-.78 4.41-.405.3.375-.075 2.94-1.545 4.155-.225.18-.435.09-.33-.165.345-.825.99-2.655.81-3.105z" fill="#FF9900" />
  </svg>
);

const PostgresIcon = () => (
  <svg className="w-5 h-5 shrink-0 text-[#336791]" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12.016 0C5.39 0 0 5.39 0 12.016c0 6.625 5.39 12.016 12.016 12.016 6.625 0 12.016-5.39 12.016-12.016C24.032 5.39 18.64 0 12.016 0zm5.176 16.54c-.657.485-1.54.743-2.584.743-1.636 0-2.915-.558-3.78-1.649-.865-1.092-1.31-2.617-1.31-4.512 0-1.921.438-3.468 1.294-4.57.857-1.103 2.115-1.677 3.717-1.677 1.02 0 1.884.24 2.549.708v2.333c-.702-.45-1.528-.686-2.436-.686-.967 0-1.706.347-2.185 1.025-.479.679-.728 1.666-.728 2.923 0 1.218.243 2.182.717 2.846.474.664 1.218 1.012 2.197 1.012.918 0 1.77-.25 2.518-.732l.031 2.236z" />
  </svg>
);

// Official Stripe Brand Icon (S symbol & wordmark)
const StripeIcon = () => (
  <svg className="w-5 h-5 shrink-0 text-[#635BFF]" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.975 15.697 0 12.165 0 9.667 0 7.589.654 6.104 1.872 4.56 3.147 3.757 4.992 3.757 7.218c0 4.839 3.771 6.491 6.861 7.607 2.693.972 3.613 1.626 3.613 2.633 0 .966-.864 1.472-2.301 1.472-2.115 0-4.945-.98-6.904-2.062L4 22.373C5.973 23.36 9.07 24 12.243 24c2.618 0 4.774-.633 6.309-1.854 1.616-1.282 2.448-3.197 2.448-5.503 0-5.011-3.799-6.687-7.024-7.493z" />
  </svg>
);

const DockerIcon = () => (
  <svg className="w-6 h-5 shrink-0 text-[#2496ED]" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.186.185.186zm0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.186.185.186zm-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.186.185.186zm-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.186.186.186zm5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185zm-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185zm-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.185-.186H5.136a.186.186 0 00-.186.185v1.888c0 .102.084.185.186.185zm-2.928 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.185-.186H2.208a.186.186 0 00-.186.185v1.888c0 .102.084.185.186.185m21.616 1.055a4.01 4.01 0 00-1.848-1.503 6.94 6.94 0 00-.518-.198c-.287-.09-.597-.137-.933-.137a5.534 5.534 0 00-1.748.277c-.45.15-.86.37-1.22.65-.08-.34-.23-.65-.43-.93a3.52 3.52 0 00-.8-.78c-.34-.23-.74-.38-1.18-.45a4.8 4.8 0 00-1.46.03H.186A.186.186 0 000 12.38v.06c0 1.25.26 2.39.77 3.4.5.99 1.18 1.83 2.01 2.5 1.02.82 2.21 1.41 3.54 1.76 1.44.38 2.99.5 4.6.35 1.57-.15 3.02-.57 4.29-1.24a10.87 10.87 0 003.22-2.73 9.47 9.47 0 001.8-3.79c.14-.64.22-1.31.25-1.99.01-.1-.05-.18-.15-.2z" />
  </svg>
);

const GraphQLIcon = () => (
  <svg className="w-5 h-5 shrink-0 text-[#E10098]" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 0L1.608 6v12L12 24l10.392-6V6L12 0zm0 2.309L20.392 7.15v9.7L12 21.691 3.608 16.85v-9.7L12 2.309zM12 4.618a7.382 7.382 0 100 14.764 7.382 7.382 0 000-14.764z" />
  </svg>
);

interface TechPartner {
  name: string;
  label: string;
  icon: React.ReactNode;
}

const techPartners: TechPartner[] = [
  { name: 'Next.js', label: 'Next.js 15', icon: <NextJsIcon /> },
  { name: 'Flutter', label: 'Flutter Mobile', icon: <FlutterIcon /> },
  { name: 'React', label: 'React', icon: <ReactIcon /> },
  { name: 'OpenAI', label: 'OpenAI / Claude', icon: <OpenAIIcon /> },
  { name: 'Python', label: 'Python & PyTorch', icon: <PythonIcon /> },
  { name: 'TypeScript', label: 'TypeScript', icon: <TypeScriptIcon /> },
  { name: 'Supabase', label: 'Supabase', icon: <SupabaseIcon /> },
  { name: 'AWS', label: 'AWS Cloud', icon: <AwsIcon /> },
  { name: 'PostgreSQL', label: 'PostgreSQL', icon: <PostgresIcon /> },
  { name: 'Stripe', label: 'Stripe Payments', icon: <StripeIcon /> },
  { name: 'Docker', label: 'Docker CI/CD', icon: <DockerIcon /> },
  { name: 'GraphQL', label: 'GraphQL & Sockets', icon: <GraphQLIcon /> },
];

export const Marquee: React.FC = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={framerSpring}
      className="py-10 border-y border-[#e5e2e0] bg-[#f9f6f4] overflow-hidden relative"
    >
      <div className="max-w-7xl mx-auto px-4 mb-5 text-center">
        <p className="text-xs uppercase tracking-widest text-[#58585e] font-semibold">
          Powering High-Growth Startups &amp; Enterprise Codebases Globally
        </p>
      </div>

      <div className="relative w-full flex overflow-hidden py-2 select-none group">
        {/* Soft edge gradient fades */}
        <div className="absolute left-0 top-0 bottom-0 w-24 sm:w-36 bg-gradient-to-r from-[#f9f6f4] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 sm:w-36 bg-gradient-to-l from-[#f9f6f4] to-transparent z-10 pointer-events-none" />

        {/* Framer Motion continuous infinite horizontal ticker */}
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: 'loop',
              duration: 28,
              ease: 'linear',
            },
          }}
          className="flex items-center w-max shrink-0 whitespace-nowrap text-[#282628] font-bold text-base sm:text-lg font-['Host_Grotesk',sans-serif]"
        >
          {/* First set of tech logos */}
          <div className="flex items-center gap-10 sm:gap-14 pr-10 sm:pr-14">
            {techPartners.map((item, idx) => (
              <div
                key={`tech-1-${idx}`}
                className="inline-flex items-center gap-2.5 opacity-80 hover:opacity-100 transition-all cursor-default group/item"
              >
                <span className="group-hover/item:scale-110 transition-transform duration-200">
                  {item.icon}
                </span>
                <span className="font-semibold tracking-tight text-[#282628] group-hover/item:text-[#574fff] transition-colors">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          {/* Duplicate set for flawless loop */}
          <div className="flex items-center gap-10 sm:gap-14 pr-10 sm:pr-14">
            {techPartners.map((item, idx) => (
              <div
                key={`tech-2-${idx}`}
                className="inline-flex items-center gap-2.5 opacity-80 hover:opacity-100 transition-all cursor-default group/item"
              >
                <span className="group-hover/item:scale-110 transition-transform duration-200">
                  {item.icon}
                </span>
                <span className="font-semibold tracking-tight text-[#282628] group-hover/item:text-[#574fff] transition-colors">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};
