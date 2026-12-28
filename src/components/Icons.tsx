import {
  BrainCircuit,
  Database,
  Network,
  Sparkles,
} from 'lucide-react';
import {
  siCplusplus,
  siFastapi,
  siGit,
  siGooglegemini,
  siGooglecloud,
  siJavascript,
  siMongodb,
  siNumpy,
  siOpenjdk,
  siPandas,
  siPlotly,
  siPython,
  siStreamlit,
  siUdacity,
} from 'simple-icons';

type SvgProps = {
  size?: number;
  className?: string;
};

export function LogoMark({ size = 32, className }: SvgProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="12" fill="#3b1f44" />
      <text
        x="20"
        y="28.5"
        textAnchor="middle"
        fill="#fbf3ec"
        fontFamily="'Instrument Serif', Georgia, 'Times New Roman', serif"
        fontStyle="italic"
        fontSize="26"
      >
        A
      </text>
      <circle cx="31" cy="10.5" r="3.2" fill="#d77f9d" />
    </svg>
  );
}

export function GithubIcon({ size = 20, className }: SvgProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

export function LinkedinIcon({ size = 20, className }: SvgProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.126 2.062 2.062 0 0 1 0 4.126zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
    </svg>
  );
}

/** A compact AWS wordmark with the signature smile. */
export function AwsGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 52 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <text
        x="4"
        y="18.5"
        fill="currentColor"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize="16.5"
        fontWeight="700"
        letterSpacing="-0.8"
      >
        aws
      </text>
      <path
        d="M7 22.6c9.9 6.3 23.8 6.2 34.1-1.4"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        d="m37.9 18.1 5.6-.6-1.9 5.3"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const SIMPLE_ICON_PATHS: Record<string, string> = {
  python: siPython.path,
  cpp: siCplusplus.path,
  java: siOpenjdk.path,
  javascript: siJavascript.path,
  gemini: siGooglegemini.path,
  fastapi: siFastapi.path,
  mongodb: siMongodb.path,
  streamlit: siStreamlit.path,
  pandas: siPandas.path,
  numpy: siNumpy.path,
  plotly: siPlotly.path,
  git: siGit.path,
  gcloud: siGooglecloud.path,
  udacity: siUdacity.path,
};

export function TechIcon({ name, size = 24, className }: { name: string } & SvgProps) {
  if (name === 'aws') {
    return <AwsGlyph className={className ? `tech-icon-aws ${className}` : 'tech-icon-aws'} />;
  }
  if (name === 'sql') {
    return <Database size={size} className={className} strokeWidth={1.7} aria-hidden="true" />;
  }
  if (name === 'ml') {
    return <BrainCircuit size={size} className={className} strokeWidth={1.6} aria-hidden="true" />;
  }
  if (name === 'genai') {
    return <Sparkles size={size} className={className} strokeWidth={1.6} aria-hidden="true" />;
  }
  if (name === 'agents') {
    return <Network size={size} className={className} strokeWidth={1.6} aria-hidden="true" />;
  }
  const path = SIMPLE_ICON_PATHS[name];
  if (!path) return null;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  );
}
