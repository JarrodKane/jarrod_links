import { AiFillInstagram } from 'react-icons/ai';
import { FaGithub, FaGlobe, FaTiktok, FaYoutube } from 'react-icons/fa';
import { SiOnlyfans } from 'react-icons/si';

type LinkProps = {
  href: string;
  children?: React.ReactNode;
  icon?: string;
  variant?: 'button' | 'round';
  label?: string;
  className?: string;
};

const variants = {
  // White button with black text
  button:
    'inline-flex justify-center items-center gap-2 px-4 py-3 rounded-md bg-white text-black font-bold leading-tight transition-colors hover:bg-neutral-300',
  // Round white social button
  round:
    'inline-flex justify-center items-center w-14 h-14 rounded-full bg-white text-black text-base transition-colors hover:bg-neutral-300',
};

const icons: Record<string, JSX.Element> = {
  youtube: <FaYoutube size="1.5em" />,
  instagram: <AiFillInstagram size="1.5em" />,
  onlyfans: <SiOnlyfans size="1.5em" />,
  tiktok: <FaTiktok size="1.4em" />,
  github: <FaGithub size="1.5em" />,
  website: <FaGlobe size="1em" />,
};

export const Link: React.FC<LinkProps> = ({
  href,
  icon,
  children,
  variant = 'button',
  label,
  className = '',
}) => {
  const Icon = icon ? icons[icon] : null;

  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      href={href}
      className={`${variants[variant]} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${className}`}
      aria-label={label}
      title={label}
    >
      {Icon && (
        <span className="shrink-0" aria-hidden="true">
          {Icon}
        </span>
      )}
      {children}
    </a>
  );
};
