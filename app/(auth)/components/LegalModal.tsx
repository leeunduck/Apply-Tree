'use client';

import React, { useEffect, useMemo, useRef } from 'react';

type DocKey = 'terms' | 'privacy';

type ContentBlock = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

type DocSpec = {
  title: string;
  contactEmail?: string;
  content: ContentBlock[];
};

export function LegalModal({
  open,
  onClose,
  docKey,
  returnFocusRef,
}: {
  open: boolean;
  onClose: () => void;
  docKey: DocKey;
  returnFocusRef?: React.RefObject<HTMLElement | null>;
}) {
  const modalRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  // body scroll lock
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // esc close
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  // focus in/out
  useEffect(() => {
    if (open) {
      const t = window.setTimeout(() => closeBtnRef.current?.focus(), 0);
      return () => window.clearTimeout(t);
    }
    if (returnFocusRef?.current) returnFocusRef.current.focus?.();
  }, [open, returnFocusRef]);

  // minimal focus trap
  const focusableSelector = "button,[href],input,select,textarea,[tabindex]:not([tabindex='-1'])";

  useEffect(() => {
    if (!open) return;
    const root = modalRef.current;
    if (!root) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;

      const nodes = Array.from(root.querySelectorAll<HTMLElement>(focusableSelector)).filter(
        el => !el.hasAttribute('disabled') && el.tabIndex !== -1,
      );
      if (nodes.length === 0) return;

      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (e.shiftKey) {
        if (active === first || !root.contains(active)) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    root.addEventListener('keydown', onKeyDown);
    return () => root.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const doc = useMemo(() => getDocSpec(docKey), [docKey]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/55 px-[2rem]"
      role="presentation"
      onMouseDown={e => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-label={doc.title}
        className="flex w-full max-w-[86rem] flex-col overflow-hidden rounded-[1.8rem] border bg-white shadow-[0_24px_80px_rgba(0,0,0,0.28)] max-h-[86vh] border-[var(--color-auth-border)]"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-[1.8rem] pt-[1.8rem] pb-[1.2rem]">
          <h2 className="m-0 t-b-16 text-[var(--color-auth-brand)]">{doc.title}</h2>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="cursor-pointer grid h-[3.6rem] w-[3.6rem] place-items-center rounded-[1.2rem] border bg-white text-[2.2rem] leading-[3.4rem] text-black/70 border-[var(--color-auth-border)]"
          >
            ×
          </button>
        </div>

        {/* Divider */}
        <div className="h-px bg-[var(--color-auth-border)]" />

        {/* Body */}
        <div className="flex-1 overflow-auto p-[1.8rem]">
          <div className="flex flex-col gap-[1.2rem]">
            {doc.content.map((block, idx) => (
              <section
                key={idx}
                className="rounded-[1.6rem] border p-[1.4rem] border-[var(--color-auth-border)] bg-white"
              >
                <h3 className="m-0 t-b-14 text-[var(--color-auth-brand)]">{block.title}</h3>

                {block.paragraphs.map((p, i) => (
                  <p key={i} className="mt-[0.8rem] mb-0 t-r-12 text-black/75 leading-[1.7]">
                    {p}
                  </p>
                ))}

                {block.bullets?.length ? (
                  <ul
                    className="mt-[1rem] mb-0 list-disc pl-[1.8rem] marker:text-[var(--color-auth-brand)]"
                    aria-label={`${block.title} 목록`}
                  >
                    {block.bullets.map((b, i) => (
                      <li key={i} className="mb-[0.6rem] t-r-12 text-black/75 leading-[1.7]">
                        {b}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>

          {/* Contact */}
          {doc.contactEmail ? (
            <div className="mt-[1.8rem] rounded-[1.4rem] border bg-white px-[1.2rem] py-[1.1rem] border-[var(--color-auth-border)]">
              <div className="flex items-center gap-[0.8rem]">
                <div className="t-b-14 text-[var(--color-auth-brand)]">문의</div>

                <a
                  href={`mailto:${doc.contactEmail}`}
                  className="inline-flex items-center rounded-[1rem] border bg-white px-[1rem] py-[0.8rem] t-b-10 text-[var(--color-auth-brand)] no-underline border-[var(--color-auth-border)]"
                >
                  {doc.contactEmail}
                </a>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function getDocSpec(docKey: DocKey): DocSpec {
  if (docKey === 'privacy') {
    return {
      title: '개인정보처리방침',
      contactEmail: 'support@applytree.local',
      content: getPrivacyContent(),
    };
  }
  return {
    title: '이용약관',
    contactEmail: 'support@applytree.local',
    content: getTermsContent(),
  };
}

function getTermsContent(): ContentBlock[] {
  return [
    {
      title: '1. 목적 및 정의',
      paragraphs: [
        '본 약관은 ApplyTree(이하 “서비스”) 이용과 관련하여 서비스 제공자와 이용자 간의 권리·의무 및 책임사항을 규정한다.',
        '이용자는 소셜 로그인으로 계정을 생성하고, 지원한 채용 공고 정보를 저장·관리하는 기능을 사용할 수 있다.',
      ],
      bullets: [
        '“이용자”란 서비스에 접속하여 본 약관에 따라 서비스를 이용하는 자를 말한다.',
        '“콘텐츠”란 이용자가 서비스에 입력·저장하는 텍스트/링크/메모 등 정보를 말한다.',
      ],
    },
    {
      title: '2. 약관의 효력 및 변경',
      paragraphs: [
        '본 약관은 서비스 화면에 게시하거나 기타 방법으로 공지함으로써 효력이 발생한다.',
        '서비스 제공자는 관련 법령을 위반하지 않는 범위에서 약관을 변경할 수 있으며, 중요한 변경이 있는 경우 적용일 및 변경사유를 명시하여 사전에 공지한다.',
      ],
      bullets: [
        '이용자가 변경된 약관에 동의하지 않는 경우 서비스 이용을 중단하고 탈퇴할 수 있다.',
        '변경 공지 이후 계속 이용하는 경우 변경된 약관에 동의한 것으로 본다.',
      ],
    },
    {
      title: '3. 계정 및 로그인(소셜 로그인)',
      paragraphs: [
        '이용자는 `Google` 또는 `Kakao` 계정을 통해 로그인할 수 있다.',
        '소셜 로그인 제공자의 정책 변경, 인증 제한, 장애 등 사유로 로그인 또는 일부 기능 이용이 제한될 수 있다.',
      ],
      bullets: [
        '이용자는 본인 소유의 계정을 사용해야 하며, 타인의 계정을 무단 사용해서는 안 된다.',
        '이용자는 언제든지 계정 탈퇴(삭제)를 요청할 수 있다.',
      ],
    },
    {
      title: '4. 서비스 제공, 변경 및 중단',
      paragraphs: [
        '서비스는 채용 공고 관리, 메모/상태 관리 등 기능을 제공하며, 운영상·기술상 필요에 따라 기능의 전부 또는 일부를 변경할 수 있다.',
        '서비스 제공자는 시스템 점검, 장애, 불가항력적 사유 발생 시 서비스 제공을 일시 중단할 수 있다.',
      ],
      bullets: [
        '중요한 변경 또는 중단이 예상되는 경우 합리적인 범위에서 사전 공지한다.',
        '무료 제공 기능의 경우 제공 내용/범위가 변경될 수 있다.',
      ],
    },

    {
      title: '5. 통지 및 공지',
      paragraphs: [
        '서비스 제공자는 이용자에게 알릴 사항이 있는 경우 서비스 내 공지사항 게시, 이메일 등 합리적인 방법으로 통지할 수 있다.',
        '이용자는 계정 정보(이메일 등)를 최신 상태로 유지할 책임이 있다.',
      ],
      bullets: [
        '공지사항 게시로 통지한 경우, 게시 시점에 통지가 도달한 것으로 볼 수 있다.',
        '이용자의 정보 미갱신으로 인해 발생한 불이익에 대해 서비스 제공자의 책임은 제한될 수 있다.',
      ],
    },

    {
      title: '6. 유료 서비스 및 결제(해당 시)',
      paragraphs: [
        '서비스는 현재 무료로 제공될 수 있으며, 향후 운영 정책에 따라 일부 기능이 유료로 전환되거나 유료 기능이 추가될 수 있다.',
        '유료 전환 또는 유료 기능 도입이 있는 경우, 적용 시점, 결제 조건 및 이용 범위를 사전에 공지한다.',
      ],
      bullets: [
        '이용자가 유료 기능을 이용하지 않는 경우에도 기본 기능은 제공될 수 있다(운영 정책에 따름).',
        '결제/환불 정책이 별도로 제공되는 경우, 해당 정책이 본 약관에 우선하여 적용될 수 있다.',
      ],
    },

    {
      title: '7. 이용자의 의무 및 금지행위',
      paragraphs: [
        '이용자는 관계 법령 및 본 약관을 준수해야 하며, 서비스 운영을 방해하는 행위를 해서는 안 된다.',
        '이용자가 입력·저장한 콘텐츠에 대한 책임은 이용자에게 있다.',
      ],
      bullets: [
        '비정상적인 트래픽 유발 또는 서비스 장애 유발 행위',
        '타인의 개인정보/저작물/권리를 침해하는 행위',
        '서비스의 취약점을 악용하거나 무단 접근을 시도하는 행위',
        '불법 정보의 저장·유포 또는 범죄에 이용하는 행위',
      ],
    },
    {
      title: '8. 지식재산권 및 콘텐츠',
      paragraphs: [
        '서비스에 대한 저작권 및 지식재산권은 서비스 제공자에게 귀속된다.',
        '이용자가 서비스 내에 저장한 콘텐츠의 권리는 이용자에게 있으며, 서비스 제공을 위해 필요한 범위에서 처리(저장·전송·표시)될 수 있다.',
      ],
      bullets: [
        '서비스 제공자는 법령 또는 권리 침해 신고에 따라 콘텐츠를 임시 차단/삭제할 수 있다.',
        '이용자는 콘텐츠에 제3자의 권리가 포함되는 경우 필요한 권리를 확보해야 한다.',
      ],
    },
    {
      title: '9. 탈퇴 및 데이터 처리',
      paragraphs: [
        '이용자는 언제든지 서비스 내 설정 또는 문의를 통해 탈퇴를 요청할 수 있다.',
        '탈퇴 시 이용자 데이터는 관련 법령 및 개인정보처리방침에 따라 처리된다.',
      ],
      bullets: [
        '법령상 보관 의무가 없는 데이터는 원칙적으로 탈퇴 후 지체 없이 삭제한다.',
        '일부 데이터는 백업/보안 목적의 보관 기간이 존재할 수 있으며, 기간 종료 후 삭제한다.',
      ],
    },
    {
      title: '10. 책임 제한(면책)',
      paragraphs: [
        '서비스 제공자는 천재지변, 불가항력, 이용자의 귀책 사유로 인한 서비스 장애에 대해 책임을 지지 않는다.',
        '서비스 제공자는 이용자가 입력한 정보의 정확성/적법성/권리 확보 여부를 보증하지 않는다.',
      ],
      bullets: [
        '무료로 제공되는 서비스의 경우 관련 법령에 특별한 규정이 없는 한 손해배상 책임이 제한될 수 있다.',
        '소셜 로그인 제공자 장애/정책 변경으로 인한 손해에 대해 서비스 제공자의 책임은 제한될 수 있다.',
      ],
    },

    {
      title: '11. 준거법 및 관할',
      paragraphs: [
        '본 약관과 서비스 이용에 관한 사항은 대한민국 법령을 준거법으로 한다.',
        '서비스 이용과 관련하여 분쟁이 발생하는 경우, 당사자 간 협의로 해결하며, 협의가 어려운 경우 관할 법원에 제기할 수 있다.',
      ],
    },
  ];
}

function getPrivacyContent(): ContentBlock[] {
  return [
    {
      title: '1. 수집하는 개인정보 항목',
      paragraphs: [
        '서비스는 소셜 로그인 및 서비스 제공을 위해 최소한의 개인정보를 수집·이용할 수 있다.',
        '수집 항목은 소셜 로그인 제공자 및 이용 환경에 따라 달라질 수 있다.',
      ],
      bullets: [
        '필수: 소셜 로그인 식별자(연동 ID), 이메일(제공되는 경우), 프로필 이름/이미지(제공되는 경우)',
        '서비스 이용 기록: 접속 로그, 기기/브라우저 정보, IP, 쿠키/세션 정보',
        '사용자 입력 데이터: 이용자가 저장한 공고 링크/메모/상태값 등(개인정보가 포함되지 않도록 권장)',
      ],
    },
    {
      title: '2. 개인정보 수집 방법',
      paragraphs: [
        '개인정보는 이용자의 소셜 로그인 과정에서 제공되는 정보 및 서비스 이용 과정에서 자동 생성되는 정보로 수집된다.',
      ],
      bullets: [
        '소셜 로그인(`Google`, `Kakao`)을 통한 제공 정보',
        '서비스 이용 과정에서 자동으로 생성·수집되는 정보(로그, 쿠키 등)',
      ],
    },
    {
      title: '3. 개인정보 이용 목적',
      paragraphs: ['수집한 개인정보는 다음 목적을 위해 이용된다.'],
      bullets: [
        '계정 생성 및 본인 확인, 로그인 처리',
        '서비스 기능 제공(공고/메모/상태 관리 등) 및 사용자별 데이터 구분',
        '고객 문의 대응 및 공지 전달',
        '서비스 품질 개선, 장애 대응, 보안 및 부정 이용 방지',
      ],
    },
    {
      title: '4. 개인정보 보관 및 이용 기간',
      paragraphs: [
        '개인정보는 원칙적으로 이용 목적 달성 시 지체 없이 파기한다.',
        '다만 관계 법령에 따라 일정 기간 보관이 필요한 경우 해당 법령에서 정한 기간 동안 보관할 수 있다.',
      ],
      bullets: [
        '회원 정보: 회원 탈퇴 시까지(법령상 보관 의무가 없는 경우)',
        '접속 기록 등: 보안/부정 이용 방지 목적의 제한적 기간 보관 후 파기',
      ],
    },

    {
      title: '5. 쿠키 및 세션에 대한 안내',
      paragraphs: [
        '서비스는 로그인 유지, 보안, 이용 환경 개선 등을 위해 쿠키 또는 세션 기술을 사용할 수 있다.',
        '이용자는 브라우저 설정을 통해 쿠키 저장을 거부하거나 삭제할 수 있으나, 이 경우 일부 기능 이용이 제한될 수 있다.',
      ],
      bullets: [
        '쿠키 거부 방법은 브라우저(Chrome/Safari 등) 설정에서 변경할 수 있다.',
        '쿠키/세션 정보는 서비스 제공 및 보안 목적 범위 내에서 사용된다.',
      ],
    },

    {
      title: '6. 제3자 제공 및 처리위탁',
      paragraphs: [
        '서비스는 원칙적으로 이용자의 개인정보를 제3자에게 제공하지 않는다.',
        '다만, 서비스 운영을 위해 인프라/인증 등 외부 서비스가 사용될 수 있으며, 이 경우 개인정보 처리위탁 또는 제3자 제공 여부와 범위를 투명하게 고지한다.',
      ],
      bullets: [
        '소셜 로그인 제공자(`Google`, `Kakao`): 인증을 위한 연동',
        '호스팅/DB/인증 인프라: 서비스 운영을 위한 처리(예: 인증/DB/로그 등)',
      ],
    },
    {
      title: '7. 이용자의 권리 및 행사 방법',
      paragraphs: [
        '이용자는 언제든지 본인 개인정보의 열람, 정정, 삭제, 처리 정지, 동의 철회를 요청할 수 있다.',
        '요청은 서비스 내 기능 또는 문의 이메일을 통해 접수할 수 있다.',
      ],
      bullets: [
        '계정 삭제(탈퇴) 요청 시, 법령상 보관 의무가 없는 개인정보는 삭제된다.',
        '소셜 로그인 제공자 계정 연동 해제는 제공자 설정에서도 별도로 가능할 수 있다.',
      ],
    },
    {
      title: '8. 개인정보 보호를 위한 조치',
      paragraphs: [
        '서비스는 개인정보 보호를 위해 접근 통제, 최소 권한 원칙, 전송 구간 보안 등 합리적인 보호 조치를 적용한다.',
      ],
      bullets: [
        '접근 권한 최소화 및 접근 기록 관리',
        '보안 업데이트 및 취약점 대응',
        '부정 이용 탐지 및 차단',
      ],
    },

    {
      title: '9. 개인정보의 파기 절차 및 방법',
      paragraphs: [
        '개인정보는 보유 기간 경과 또는 처리 목적 달성 시 지체 없이 파기한다.',
        '파기 시 전자적 파일 형태의 정보는 복구 불가능한 방법으로 삭제하며, 출력물은 분쇄 또는 소각한다.',
      ],
      bullets: ['전자적 파일: 복구 불가능한 방식으로 영구 삭제', '출력물: 분쇄 또는 소각'],
    },

    {
      title: '10. 개인정보 관련 문의',
      paragraphs: [
        '개인정보 보호 및 처리와 관련한 문의, 불만 처리, 피해 구제 요청은 아래 이메일로 접수할 수 있다.',
      ],
    },
  ];
}
