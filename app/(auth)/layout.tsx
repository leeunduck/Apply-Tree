import Image from 'next/image';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="container-auth grid min-h-screen grid-cols-1 lg:grid-cols-2">
      {/* Left: Illustration area */}
      <div className="auth-illust-bg hidden lg:flex items-center justify-center">
        <Image src="/tree_illust.png" alt="Login illustration" width={520} height={520} priority />
      </div>

      {/* Right: Auth panel */}
      <div className="flex items-center justify-center">
        <div className="auth-panel">{children}</div>
      </div>
    </div>
  );
}
