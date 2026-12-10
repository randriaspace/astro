import { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

const baseProps: Pick<
  SVGProps<SVGSVGElement>,
  'viewBox' | 'fill' | 'stroke' | 'strokeWidth' | 'strokeLinecap' | 'strokeLinejoin'
> = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.35,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

/** Flaticon UI Thin Rounded style: graduation cap (fi-tr-graduation-cap) */
export function ThinRoundedGraduationCap(props: IconProps) {
  return (
    <svg {...baseProps} aria-hidden="true" {...props}>
      <path d="M2.75 9.25L12 5l9.25 4.25L12 13.5 2.75 9.25z" />
      <path d="M6.25 11.1v4.65c0 1.4 2.58 2.75 5.75 2.75s5.75-1.35 5.75-2.75V11.1" />
      <path d="M20.5 9.75v5.5" />
      <circle cx="20.5" cy="16.5" r="0.9" />
    </svg>
  );
}

/** Flaticon UI Thin Rounded style: planet with orbital ring (fi-tr-planet-ringed) */
export function ThinRoundedPlanetOrbit(props: IconProps) {
  return (
    <svg {...baseProps} aria-hidden="true" {...props}>
      <circle cx="12" cy="12" r="5.5" />
      <path d="M5.2 15.8c-2.3.5-3.65.1-3.35-1.15.42-1.75 4.86-4.53 10.15-6.25 5.3-1.72 9.75-1.72 10.15.03.32 1.38-1.95 3.35-5.65 4.85" />
      <circle cx="18.2" cy="5.8" r="0.8" />
    </svg>
  );
}

/** Flaticon UI Thin Rounded style: observatory telescope (fi-tr-telescope) */
export function ThinRoundedTelescope(props: IconProps) {
  return (
    <svg {...baseProps} aria-hidden="true" {...props}>
      <path d="M4.2 10.8l12.6-5.2a1.4 1.4 0 0 1 1.85.75l1.1 2.65a1.4 1.4 0 0 1-.75 1.85L6.4 16.05a1.2 1.2 0 0 1-1.56-.65l-.85-2.05a1.95 1.95 0 0 1 .21-2.55z" />
      <path d="M13.6 7l1.8 4.4" />
      <path d="M11.8 14.1v6.4" />
      <path d="M11.8 14.1l-4 6.4" />
      <path d="M11.8 14.1l4 6.4" />
    </svg>
  );
}

/** Flaticon UI Thin Rounded style: constellation / stars & sparkles (fi-tr-sparkles) */
export function ThinRoundedSparkles(props: IconProps) {
  return (
    <svg {...baseProps} aria-hidden="true" {...props}>
      <path d="M10.5 3.5l1.35 4.15L16 9l-4.15 1.35L10.5 14.5l-1.35-4.15L5 9l4.15-1.35L10.5 3.5z" />
      <path d="M18.2 14l.65 2.05L20.9 16.7l-2.05.65L18.2 19.4l-.65-2.05-2.05-.65 2.05-.65.65-2.05z" />
      <path d="M6.2 15.8l.45 1.45 1.45.45-1.45.45-.45 1.45-.45-1.45-1.45-.45 1.45-.45.45-1.45z" />
    </svg>
  );
}

/** Flaticon UI Thin Rounded style: laptop / briefcase engineering (fi-tr-briefcase) */
export function ThinRoundedBriefcase(props: IconProps) {
  return (
    <svg {...baseProps} aria-hidden="true" {...props}>
      <rect x="3.25" y="7.5" width="17.5" height="12.25" rx="3" />
      <path d="M8.75 7.5V5.75a2 2 0 0 1 2-2h2.5a2 2 0 0 1 2 2V7.5" />
      <path d="M3.25 12.75c2.7 1.15 5.65 1.75 8.75 1.75s6.05-.6 8.75-1.75" />
      <path d="M12 13.75v1.75" />
    </svg>
  );
}

/** Flaticon UI Thin Rounded style: paper plane (fi-tr-paper-plane) */
export function ThinRoundedPaperPlane(props: IconProps) {
  return (
    <svg {...baseProps} aria-hidden="true" {...props}>
      <path d="M20.5 3.8L3.4 10.4a.85.85 0 0 0 .06 1.6l6.74 2.25 2.25 6.74a.85.85 0 0 0 1.6.06l6.6-17.1a.6.6 0 0 0-.15-.15z" />
      <path d="M10.2 14.25L19.9 4.5" />
    </svg>
  );
}

/** Flaticon UI Thin Rounded style: microchip / scientific compute (fi-tr-microchip) */
export function ThinRoundedCpu(props: IconProps) {
  return (
    <svg {...baseProps} aria-hidden="true" {...props}>
      <rect x="6.5" y="6.5" width="11" height="11" rx="2.5" />
      <rect x="9.5" y="9.5" width="5" height="5" rx="1" />
      <path d="M9.5 3.5v3M14.5 3.5v3M9.5 17.5v3M14.5 17.5v3M3.5 9.5h3M3.5 14.5h3M17.5 9.5h3M17.5 14.5h3" />
    </svg>
  );
}

/** Flaticon UI Thin Rounded style: community users (fi-tr-users) */
export function ThinRoundedUsers(props: IconProps) {
  return (
    <svg {...baseProps} aria-hidden="true" {...props}>
      <circle cx="9.25" cy="8.25" r="3.25" />
      <path d="M3.5 18.75c0-2.75 2.55-4.75 5.75-4.75s5.75 2 5.75 4.75" />
      <circle cx="16.75" cy="9.5" r="2.25" />
      <path d="M16.75 14.25c2.25.25 3.75 1.65 3.75 3.9" />
    </svg>
  );
}

/** Flaticon UI Thin Rounded style: open book (fi-tr-book-open-cover) */
export function ThinRoundedBookOpen(props: IconProps) {
  return (
    <svg {...baseProps} aria-hidden="true" {...props}>
      <path d="M12 6.25c-2.2-1.5-5.35-1.75-8.25-.75v12.25c2.9-1 6.05-.75 8.25.75" />
      <path d="M12 6.25c2.2-1.5 5.35-1.75 8.25-.75v12.25c-2.9-1-6.05-.75-8.25.75" />
      <path d="M12 6.25V18.5" />
    </svg>
  );
}

/** Flaticon UI Thin Rounded style: medal / award (fi-tr-award) */
export function ThinRoundedAward(props: IconProps) {
  return (
    <svg {...baseProps} aria-hidden="true" {...props}>
      <circle cx="12" cy="9.25" r="5.5" />
      <path d="M8.75 13.85L7.5 20.5l4.5-2.1 4.5 2.1-1.25-6.65" />
    </svg>
  );
}

/** Flaticon UI: fi-brands-github (GitHub solid/filled brand mark) */
export function FlaticonBrandsGithub(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

/** Flaticon UI: fi-brands-linkedin-circle (LinkedIn filled circle style mark) */
export function FlaticonBrandsLinkedinCircle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.477 2 12c0 5.524 4.477 10 10 10s10-4.476 10-10c0-5.523-4.477-10-10-10zM8.52 7.37a1.18 1.18 0 1 1-2.36 0 1.18 1.18 0 0 1 2.36 0zm-.24 2.45v6.86H6.38V9.82h1.9zm9.34 6.86h-1.9v-3.37c0-.85-.3-1.43-1.07-1.43-.59 0-.94.4-1.1.78-.05.14-.07.33-.07.52v3.5h-1.9s.02-6.22 0-6.86h1.9v.97c.25-.39.71-.95 1.73-.95 1.26 0 2.21.82 2.21 2.6v4.24z"
      />
    </svg>
  );
}

export const FilledGithubIcon = FlaticonBrandsGithub;
export const FilledLinkedinIcon = FlaticonBrandsLinkedinCircle;
