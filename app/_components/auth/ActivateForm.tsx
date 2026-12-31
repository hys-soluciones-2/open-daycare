import Link from "next/link";
import InvitationCard from "@/app/_components/auth/InvitationCard";
import type { Invitation } from "@/app/_data/types";

interface ActivateFormProps {
  invitation: Invitation;
}

export default function ActivateForm({ invitation }: ActivateFormProps) {
  return (
    <div className="w-full">
      <h1 className="mb-[8px] font-display text-[32px] leading-[1.15] font-semibold text-[#3F362E]">
        Bienvenida a OpenDayCare
      </h1>
      <p className="mb-[26px] text-[15.5px] leading-[1.55] text-[#94887B]">
        Te invitaron a seguir el día de tu hijo. Creá tu contraseña para
        activar la cuenta.
      </p>

      <InvitationCard invitation={invitation} />

      <div className="mb-[8px] text-[12px] leading-[normal] font-bold tracking-[0.7px] text-[#94887B]">
        CÓDIGO DE INVITACIÓN
      </div>
      <input
        type="text"
        defaultValue={invitation.code}
        className="mb-[18px] w-full rounded-[14px] border-[1.5px] border-[#EADFD0] bg-white p-[14px_16px] font-display text-[18px] leading-[normal] font-bold tracking-[3px] text-[#3F362E] focus:outline-none"
      />

      <div className="mb-[8px] text-[12px] leading-[normal] font-bold tracking-[0.7px] text-[#94887B]">
        EMAIL
      </div>
      <input
        type="email"
        defaultValue={invitation.email}
        className="mb-[18px] w-full rounded-[14px] border-[1.5px] border-[#EADFD0] bg-white p-[14px_16px] text-[15px] leading-[normal] text-[#3F362E] focus:outline-none"
      />

      <div className="mb-[8px] text-[12px] leading-[normal] font-bold tracking-[0.7px] text-[#94887B]">
        CREAR CONTRASEÑA
      </div>
      <input
        type="password"
        defaultValue="contraseña"
        className="mb-[18px] w-full rounded-[14px] border-[1.5px] border-[#F2A78E] bg-white p-[14px_16px] text-[15px] leading-[normal] text-[#3F362E] focus:outline-none"
      />

      <label className="mb-[24px] flex cursor-pointer items-start gap-[12px] rounded-[14px] bg-[#FBF1D6] p-[14px_16px]">
        <input type="checkbox" defaultChecked className="peer sr-only" />
        <span className="mt-[1px] flex h-[24px] w-[24px] flex-none items-center justify-center rounded-[8px] border-[1.5px] border-[#E3D6AE] bg-white peer-checked:border-[#5FB97E] peer-checked:bg-[#5FB97E]">
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#fff"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </span>
        <span className="text-[14px] leading-[1.45] text-[#8A7234]">
          Autorizo a la guardería a tomar y compartir fotos de mi hijo dentro de
          la app.
        </span>
      </label>

      <Link
        href="/"
        className="block w-full rounded-[15px] bg-[linear-gradient(180deg,#F4977E,#EE8164)] p-[15px] text-center text-[16px] leading-[normal] font-extrabold text-white shadow-[0_10px_22px_-8px_rgba(238,129,100,.7)]"
      >
        Activar mi cuenta
      </Link>

      <p className="mt-[22px] mb-0 text-center text-[14.5px] leading-[normal] text-[#94887B]">
        ¿Ya tenés cuenta?{" "}
        <Link href="/login" className="font-extrabold text-[#C5503A]">
          Iniciar sesión
        </Link>
      </p>
    </div>
  );
}
