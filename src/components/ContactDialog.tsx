import { useMutation } from "@tanstack/react-query";
import { ArrowUpRight, CircleCheck } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactEndpoint } from "@/lib/contact-endpoint";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";

async function send(input: ContactInput): Promise<{ ok: boolean }> {
  const response = await fetch(contactEndpoint(window.location.hostname), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  if (!response.ok) return { ok: false };
  const result = (await response.json()) as { ok?: unknown };
  return { ok: result.ok === true };
}

type Errors = { email?: string; message?: string; privacyConsent?: string };

export function ContactDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);

  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (result) => {
      if (!result.ok) return;
      setDone(true);
      setEmail("");
      setMessage("");
      setConsent(false);
    },
  });
  const failed = mutation.isError || (mutation.data !== undefined && !mutation.data.ok);

  const handleOpenChange = (next: boolean) => {
    if (!next) {
      setDone(false);
      setErrors({});
      mutation.reset();
    }
    onOpenChange(next);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (mutation.isPending) return;
    const parsed = contactSchema.safeParse({ email, message, privacyConsent: consent, trap });
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === "email" || key === "message" || key === "privacyConsent") {
          next[key] ??= issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate(parsed.data);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-h-[90vh] gap-6 overflow-y-auto rounded-[24px] border-ink/10 bg-cream p-7 sm:rounded-[24px] sm:p-9">
        {done ? (
          <div className="py-6 text-center">
            <CircleCheck className="mx-auto text-forest" size={40} strokeWidth={1.5} />
            <DialogTitle className="mt-5 text-2xl font-semibold tracking-[-0.03em] text-forest">
              문의가 접수되었습니다
            </DialogTitle>
            <DialogDescription className="mt-3 text-sm leading-7 text-ink/60">
              남겨주신 내용을 확인한 뒤 이메일로 연락드리겠습니다.
            </DialogDescription>
            <button
              type="button"
              onClick={() => handleOpenChange(false)}
              className="mt-8 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-ink"
            >
              닫기
            </button>
          </div>
        ) : (
          <>
            <DialogHeader className="space-y-3">
              <p className="section-label">Contact us</p>
              <DialogTitle className="text-2xl font-semibold tracking-[-0.03em] text-forest">
                문의하기
              </DialogTitle>
              <DialogDescription className="text-sm leading-7 text-ink/60">
                SaaS 도입과 전문 인력에 대해 궁금한 점을 남겨주세요.
              </DialogDescription>
            </DialogHeader>

            <form className="space-y-5" onSubmit={handleSubmit} noValidate>
              <div className="space-y-2">
                <Label htmlFor="contact-email" className="text-forest">
                  이메일
                </Label>
                <Input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  placeholder="name@company.com"
                  maxLength={255}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  aria-invalid={errors.email ? true : undefined}
                  className="h-11 rounded-xl bg-white"
                />
                {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="contact-message" className="text-forest">
                  내용
                </Label>
                <Textarea
                  id="contact-message"
                  rows={5}
                  maxLength={2000}
                  placeholder="문의하실 내용을 적어주세요."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  aria-invalid={errors.message ? true : undefined}
                  className="rounded-xl bg-white"
                />
                {errors.message && <p className="text-xs text-destructive">{errors.message}</p>}
              </div>

              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  data-testid="contact-trap"
                  tabIndex={-1}
                  autoComplete="off"
                  value={trap}
                  onChange={(e) => setTrap(e.target.value)}
                />
              </div>

              <div className="space-y-2 rounded-xl border border-ink/10 bg-sand/60 p-4">
                <p className="text-xs leading-6 text-ink/60">
                  수집 항목: 이메일, 문의 내용
                  <br />
                  이용 목적: 문의 확인 및 답변
                </p>
                <div className="flex items-start gap-3 pt-1">
                  <Checkbox
                    id="contact-consent"
                    checked={consent}
                    onCheckedChange={(value) => setConsent(value === true)}
                    className="mt-0.5 bg-white"
                  />
                  <Label htmlFor="contact-consent" className="text-sm leading-5 text-ink/80">
                    개인정보 수집 및 이용에 동의합니다. (필수)
                  </Label>
                </div>
                {errors.privacyConsent && (
                  <p className="text-xs text-destructive">{errors.privacyConsent}</p>
                )}
              </div>

              {failed && (
                <p role="alert" className="text-sm text-destructive">
                  문의를 보내지 못했습니다. 잠시 후 다시 시도해 주세요.
                </p>
              )}

              <button
                type="submit"
                disabled={mutation.isPending}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-ink disabled:cursor-not-allowed disabled:opacity-60"
              >
                {mutation.isPending ? "보내는 중..." : "문의 보내기"}
                {!mutation.isPending && <ArrowUpRight size={17} />}
              </button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
