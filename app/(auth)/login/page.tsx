import Image from 'next/image';

export default function LoginPage() {
  return (
    <div className="flex w-full flex-col items-center">
      {/* Logo + Title */}
      <div className="flex w-full max-w-[42rem] flex-col items-center gap-[1.5rem]">
        <Image src="/applytree_logo1.png" alt="ApplyTree logo" width={200} height={200} priority />

        <h1 className="t-b-32 text-[#111827]">만나서 반가워요!</h1>
      </div>

      {/* Buttons */}
      <div className="mt-[3.2rem] flex w-full max-w-[42rem] flex-col gap-[1.8rem]">
        {/* Google */}
        <button
          type="button"
          className="flex h-[5rem] w-full items-center justify-center gap-[0.8rem] rounded-[2.4rem] border-2 border-[#e5e7eb] bg-white t-m-16 text-[#111827] transition-colors hover:border-[#1fa971]"
        >
          <Image src="/icon-google.png" alt="Google" width={20} height={20} />
          Continue with Google
        </button>

        {/* Kakao */}
        <button
          type="button"
          className="flex h-[5rem] w-full items-center justify-center gap-[0.8rem] rounded-[2.4rem] border-2 border-[#e5e7eb] bg-white t-m-16 text-[#111827] transition-colors hover:border-[#1fa971]"
        >
          <Image src="/icon-kakao-talk.png" alt="Kakao" width={28} height={28} />
          Continue with Kakao
        </button>
      </div>

      {/* Footer */}
      <p className="mt-[2.4rem] max-w-[42rem] text-center t-r-12 text-[#6b7280]">
        계속하면{' '}
        <a href="#" className="text-[#1fa971] underline-offset-2 hover:underline">
          이용약관
        </a>{' '}
        및{' '}
        <a href="#" className="text-[#1fa971] underline-offset-2 hover:underline">
          개인정보처리방침
        </a>
        에 동의합니다.
      </p>
    </div>
  );
}
