import Link from "next/link";

interface GlassButtonProps {
  href: string;
  children: React.ReactNode;
  className?: string;
}

export default function GlassButton({ href, children, className = "" }: GlassButtonProps) {
  return (
    <Link
      href={href}
      className={`
        inline-block no-underline text-ink cursor-pointer
        bg-gradient-to-br from-[#ffffffdb] to-[#ffffff91]
        border border-[#ffffffd9]
        shadow-[inset_0_1px_0_#fffe,0_2px_8px_#1112]
        backdrop-blur-[12px] backdrop-saturate-[1.35]
        hover:from-[#fffffff7] hover:to-[#ffffffbf]
        px-3 py-1.5 rounded-[18px] text-xs
        ${className}
      `}
    >
      {children}
    </Link>
  );
}
