'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { AuthSocialButton } from '../components/AuthSocialButton';
import { LegalModal } from '../components/LegalModal';

export default function LoginPage() {
  const [open, setOpen] = useState(false);
  const [docKey, setDocKey] = useState<'terms' | 'privacy'>('terms');

  // 모달 닫힐 때 포커스 되돌릴 버튼(기준)
  const openerRef = useRef<HTMLButtonElement | null>(null);

  return (
    <div className="flex w-full flex-col items-center">
      {/* Logo + Title */}
      <div className="flex w-full max-w-[42rem] flex-col items-center gap-[1.5rem]">
        <Image src="/applytree_logo1.png" alt="ApplyTree logo" width={200} height={200} priority />
        <h1 className="t-b-32 text-auth-title">만나서 반가워요!</h1>
      </div>

      {/* Social buttons */}
      <div className="mt-[3.2rem] flex w-full max-w-[42rem] flex-col gap-[1.8rem]">
        <AuthSocialButton iconSrc="/icon-google.png" iconAlt="Google">
          Continue with Google
        </AuthSocialButton>

        <AuthSocialButton iconSrc="/icon-kakao-talk.png" iconAlt="Kakao" iconSize={28}>
          Continue with Kakao
        </AuthSocialButton>
      </div>

      {/* Notice */}
      <p className="mt-[2.4rem] max-w-[42rem] text-center t-r-12 text-auth-muted">
        계속하면{' '}
        <button
          ref={openerRef}
          type="button"
          className="cursor-pointer text-auth-brand underline-offset-2 hover:underline"
          onClick={() => {
            setDocKey('terms');
            setOpen(true);
          }}
        >
          이용약관
        </button>{' '}
        및{' '}
        <button
          type="button"
          className="cursor-pointer text-auth-brand underline-offset-2 hover:underline"
          onClick={() => {
            setDocKey('privacy');
            setOpen(true);
          }}
        >
          개인정보처리방침
        </button>
        에 동의합니다.
      </p>

      {/* One modal for both docs */}
      <LegalModal
        open={open}
        onClose={() => setOpen(false)}
        docKey={docKey}
        returnFocusRef={openerRef}
      />
    </div>
  );
}
