import * as React from "react";
import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import { render } from "@react-email/render";

interface Props {
  code: string;
}

function OtpEmail({ code }: Props) {
  return (
    <Html lang="ar" dir="rtl">
      <Head />
      <Preview>رمز التحقق الخاص بك: {code}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={h1}>منصة شكاوى الإمارات</Heading>
          <Text style={p}>مرحباً،</Text>
          <Text style={p}>
            استخدم رمز التحقق التالي لإكمال تسجيل البلاغ:
          </Text>
          <Section style={codeBox}>
            <Text style={codeText}>{code}</Text>
          </Section>
          <Text style={pMuted}>صلاحية الرمز 5 دقائق فقط.</Text>
          <Text style={pMuted}>
            إذا لم تطلب هذا الرمز، تجاهل هذه الرسالة.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

const main: React.CSSProperties = {
  backgroundColor: "#ffffff",
  fontFamily:
    "'Segoe UI', Tahoma, Geneva, Verdana, Arial, sans-serif",
  direction: "rtl",
};
const container: React.CSSProperties = {
  padding: "32px 24px",
  maxWidth: "560px",
  margin: "0 auto",
};
const h1: React.CSSProperties = {
  color: "#0f172a",
  fontSize: "22px",
  fontWeight: 700,
  margin: "0 0 20px",
  textAlign: "right",
};
const p: React.CSSProperties = {
  color: "#0f172a",
  fontSize: "15px",
  lineHeight: 1.7,
  margin: "8px 0",
  textAlign: "right",
};
const pMuted: React.CSSProperties = { ...p, color: "#64748b", fontSize: "13px" };
const codeBox: React.CSSProperties = {
  background: "linear-gradient(135deg,#e0f2fe,#f0f9ff)",
  border: "1px solid #bae6fd",
  borderRadius: "14px",
  padding: "20px",
  textAlign: "center",
  margin: "20px 0",
};
const codeText: React.CSSProperties = {
  fontSize: "34px",
  fontWeight: 800,
  letterSpacing: "10px",
  color: "#0369a1",
  margin: 0,
  direction: "ltr",
};

export async function renderOtpEmail(code: string): Promise<{ html: string; text: string }> {
  const html = await render(<OtpEmail code={code} />);
  const text = `رمز التحقق الخاص بك: ${code}\n\nصلاحية الرمز 5 دقائق فقط.\nإذا لم تطلب هذا الرمز، تجاهل هذه الرسالة.`;
  return { html, text };
}
