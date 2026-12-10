"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { site } from "@/data/site";

const fieldClass =
  "mt-2 w-full border-b border-ink/25 bg-transparent pb-3 text-[14px] tracking-[0.02em] text-ink outline-none transition-colors placeholder:text-ink-mute/70 focus:border-umi";

function Field({
  label,
  required,
  htmlFor,
  children,
  className,
}: {
  label: string;
  required?: boolean;
  htmlFor: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label
        htmlFor={htmlFor}
        className="flex items-center gap-2 text-[10.5px] tracking-[0.16em] text-ink-soft"
      >
        {label}
        {required ? (
          <span className="rounded-sm bg-coral-pale px-1.5 py-0.5 text-[8.5px] tracking-[0.08em] text-coral">
            必須
          </span>
        ) : null}
      </label>
      {children}
    </div>
  );
}

export default function Reserve() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setName(String(data.get("name") ?? ""));
    setSubmitted(true);
  }

  return (
    <section id="reserve" className="scroll-mt-20 bg-umi py-20 text-suna-light md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading
                eyebrow="Reservation"
                title={"テラス席の、\nご予約。"}
                lead="テラス席のみ、前日までに承ります。店内は当日の順番制です。6名以上の場合はお電話ください。"
                tone="light"
              />

              <dl className="mt-9 space-y-4 border-t border-suna/25 pt-6 text-[11.5px] leading-[1.9] text-suna/80">
                <div className="flex gap-4">
                  <dt className="w-16 shrink-0 text-[9.5px] tracking-[0.16em] text-suna/55">返信</dt>
                  <dd>2営業日以内</dd>
                </div>
                <div className="flex gap-4">
                  <dt className="w-16 shrink-0 text-[9.5px] tracking-[0.16em] text-suna/55">定休日</dt>
                  <dd>木曜日（返信は翌日になります）</dd>
                </div>
                <div className="flex gap-4">
                  <dt className="w-16 shrink-0 text-[9.5px] tracking-[0.16em] text-suna/55">電話</dt>
                  <dd>{site.tel}（8:00 - 17:00）</dd>
                </div>
              </dl>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="rounded-2xl bg-suna-light p-6 text-ink sm:p-9 md:p-10">
              {submitted ? (
                <div role="status" aria-live="polite" className="flex min-h-[26rem] flex-col justify-center">
                  <span
                    aria-hidden
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-umi text-lg text-suna-light"
                  >
                    ✓
                  </span>
                  <p className="mt-6 text-[10px] tracking-[0.26em] text-umi">THANK YOU</p>
                  <h3 className="mt-3 font-mincho text-[1.5rem] leading-[1.7] tracking-[0.05em] text-ink">
                    {name ? `${name} さま、` : ""}
                    <br />
                    ご予約ありがとうございます。
                  </h3>
                  <p className="jp-lead mt-5 text-[12.5px] leading-[2.05] text-ink-soft">
                    内容を確認のうえ、2営業日以内にご入力のメールアドレスへ空き状況をご連絡します。
                    海の状態により、テラス席を店内へご案内する場合があります。
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-8 self-start rounded-full border border-ink/25 px-5 py-3 text-[11.5px] tracking-[0.1em] text-ink transition-colors hover:bg-ink hover:text-suna-light"
                  >
                    別の日でも相談する
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate={false}>
                  <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
                    <Field label="お名前" required htmlFor="name">
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="比嘉 花子"
                        className={fieldClass}
                      />
                    </Field>

                    <Field label="メールアドレス" required htmlFor="email">
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="hanako@example.com"
                        className={fieldClass}
                      />
                    </Field>

                    <Field label="電話番号" htmlFor="tel">
                      <input
                        id="tel"
                        name="tel"
                        type="tel"
                        autoComplete="tel"
                        placeholder="090-0000-0000"
                        className={fieldClass}
                      />
                    </Field>

                    <Field label="人数" required htmlFor="people">
                      <select id="people" name="people" required defaultValue="" className={fieldClass}>
                        <option value="" disabled>
                          選択してください
                        </option>
                        {[1, 2, 3, 4, 5, 6].map((count) => (
                          <option key={count} value={count}>
                            {count}名
                          </option>
                        ))}
                      </select>
                    </Field>

                    <Field label="希望日" required htmlFor="date">
                      <input id="date" name="date" type="date" required className={fieldClass} />
                    </Field>

                    <Field label="希望時間" required htmlFor="time">
                      <select id="time" name="time" required defaultValue="" className={fieldClass}>
                        <option value="" disabled>
                          選択してください
                        </option>
                        <option value="8:00-10:00">8:00 – 10:00（朝）</option>
                        <option value="11:00-13:00">11:00 – 13:00（昼）</option>
                        <option value="14:00-16:30">14:00 – 16:30（午後）</option>
                      </select>
                    </Field>

                    <Field label="ご要望" htmlFor="note" className="sm:col-span-2">
                      <textarea
                        id="note"
                        name="note"
                        rows={4}
                        placeholder="ペット同伴、子ども連れ、アレルギー、席の希望など"
                        className={`${fieldClass} resize-none`}
                      />
                    </Field>
                  </div>

                  <button
                    type="submit"
                    className="group mt-9 flex w-full items-center justify-center gap-3 rounded-full bg-umi px-6 py-4 text-[13px] tracking-[0.12em] text-suna-light transition-colors hover:bg-umi-deep"
                  >
                    この内容で予約を申し込む
                    <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </button>

                  <p className="mt-4 text-[10px] leading-[1.8] tracking-[0.03em] text-ink-mute">
                    ※ このフォームはデモ用です。入力内容は送信・保存されません。
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
