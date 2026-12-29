import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'VISHI DAILY — Sign In',
    template: '%s | VISHI DAILY',
  },
  description: 'Sign in to your VISHI DAILY account to order fresh groceries online.',
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="auth-layout">
      {children}
    </div>
  );
}
