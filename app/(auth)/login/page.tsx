import Image from 'next/image';
import { AuthSocialButton } from '../components/AuthSocialButton';

export default function LoginPage() {
  return (
    <div className="flex w-full flex-col items-center">
      <div className="flex w-full max-w-[42rem] flex-col items-center gap-[1.5rem]">
        <Image src="/applytree_logo1.png" alt="ApplyTree logo" width={200} height={200} priority />
        <h1 className="t-b-32 text-auth-title">만나서 반가워요!</h1>
      </div>

      <div className="mt-[3.2rem] flex w-full max-w-[42rem] flex-col gap-[1.8rem]">
        <AuthSocialButton iconSrc="/icon-google.png" iconAlt="Google">
          Continue with Google
        </AuthSocialButton>

        <AuthSocialButton iconSrc="/icon-kakao-talk.png" iconAlt="Kakao" iconSize={28}>
          Continue with Kakao
        </AuthSocialButton>
      </div>

      <p className="mt-[2.4rem] max-w-[42rem] text-center t-r-12 text-auth-muted">
        계속하면{' '}
        <a href="#" className="text-auth-brand underline-offset-2 hover:underline">
          이용약관
        </a>{' '}
        및{' '}
        <a href="#" className="text-auth-brand underline-offset-2 hover:underline">
          개인정보처리방침
        </a>
        에 동의합니다.
      </p>
    </div>
  );
}
