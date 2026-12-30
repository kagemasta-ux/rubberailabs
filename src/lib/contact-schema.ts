import { z } from "zod";

export const contactSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "이메일을 입력해 주세요.")
    .max(255, "이메일이 너무 깁니다.")
    .email("올바른 이메일 주소를 입력해 주세요."),
  message: z
    .string()
    .trim()
    .min(1, "문의 내용을 입력해 주세요.")
    .max(2000, "문의 내용은 2000자 이내로 입력해 주세요."),
  privacyConsent: z.literal(true, "개인정보 수집 및 이용에 동의해 주세요."),
  // Hidden field a person leaves empty.
  trap: z.string().max(200).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
