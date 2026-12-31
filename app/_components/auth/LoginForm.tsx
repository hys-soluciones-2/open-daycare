import Link from "next/link";

export default function LoginForm() {
  return (
    <div className="w-full max-w-[392px]">
      <h2 className="mb-[6px] font-display text-[30px] leading-[normal] font-semibold text-[#3F362E]">
        Iniciar sesión
      </h2>
      <p className="mb-[28px] text-[15px] leading-[normal] text-[#94887B]">
        Ingresá para ver el día de hoy.
      </p>

      <div className="mb-[9px] text-[12px] leading-[normal] font-bold tracking-[0.7px] text-[#94887B]">
        EMAIL
      </div>
      <input
        type="email"
        defaultValue="caro@opendaycare.com"
        className="mb-[18px] w-full rounded-[14px] border-[1.5px] border-[#EADFD0] bg-white p-[14px_16px] text-[15px] leading-[normal] text-[#3F362E] placeholder:text-[#B6A99B] focus:outline-none"
      />

      <div className="mb-[8px] text-[12px] leading-[normal] font-bold tracking-[0.7px] text-[#94887B]">
        CONTRASEÑA
      </div>
      <input
        type="password"
        placeholder="••••••••"
        className="mb-[10px] w-full rounded-[14px] border-[1.5px] border-[#EADFD0] bg-white p-[14px_16px] text-[15px] leading-[normal] text-[#3F362E] placeholder:text-[#B6A99B] focus:outline-none"
      />
      <div className="mb-[20px] text-right leading-[normal]">
        <span className="cursor-pointer text-[13.5px] font-bold text-[#C5503A]">
          ¿Olvidaste tu contraseña?
        </span>
      </div>

      <Link
        href="/"
        className="block w-full cursor-pointer rounded-[15px] bg-[linear-gradient(180deg,#F4977E,#EE8164)] p-[15px] text-center text-[16px] leading-[normal] font-extrabold text-white shadow-[0_10px_22px_-8px_rgba(238,129,100,.7)]"
      >
        Iniciar sesión
      </Link>

      <p className="mt-[24px] mb-0 text-center text-[14.5px] leading-[normal] text-[#94887B]">
        ¿Te invitó la guardería?{" "}
        <Link href="/activate-account" className="font-extrabold text-[#C5503A]">
          Activá tu cuenta
        </Link>
      </p>
    </div>
  );
}
