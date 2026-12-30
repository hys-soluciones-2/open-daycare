import AuthBrandPanel from "@/app/_components/auth/AuthBrandPanel";
import LoginForm from "@/app/_components/auth/LoginForm";

export default function LoginPage() {
  return (
    <div className="grid min-h-screen grid-cols-1 bg-[#FBF4EC] lg:grid-cols-[1.05fr_1fr]">
      <div className="hidden lg:grid">
        <AuthBrandPanel />
      </div>
      <div className="flex items-center justify-center p-[40px]">
        <LoginForm />
      </div>
    </div>
  );
}
