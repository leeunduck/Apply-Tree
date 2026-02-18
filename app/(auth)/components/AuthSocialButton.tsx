import Image from 'next/image';

type AuthSocialButtonProps = {
  iconSrc: string;
  iconAlt: string;
  iconSize?: number;
  children: React.ReactNode;
  onClick?: () => void;
};

export function AuthSocialButton({
  iconSrc,
  iconAlt,
  iconSize = 20,
  children,
  onClick,
}: AuthSocialButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="cursor-pointer flex h-[6rem] w-full items-center justify-center gap-[0.8rem] rounded-[2.4rem] border-2 border-auth-border bg-white t-m-16 text-auth-title transition-colors hover:border-auth-brand"
    >
      <Image src={iconSrc} alt={iconAlt} width={iconSize} height={iconSize} />
      {children}
    </button>
  );
}
