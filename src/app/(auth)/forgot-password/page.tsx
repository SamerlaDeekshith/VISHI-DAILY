import type { Metadata } from 'next';
import ForgotPasswordForm from '@/components/auth/ForgotPasswordForm';

export const metadata: Metadata = {
  title: 'Forgot Password',
  description: 'Reset your VISHI DAILY account password.',
};

export default function ForgotPasswordPage() {
  return <ForgotPasswordForm />;
}
