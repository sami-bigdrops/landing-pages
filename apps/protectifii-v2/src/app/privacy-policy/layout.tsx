import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Protectifii",
  description: "Privacy policy for using Protectifii's insurance comparison services.",
};

export default function PrivacyPolicyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-screen overflow-y-auto">
      {children}
    </div>
  );
}
