import { useState } from "react";
import { UserRound } from "lucide-react";

export function MemberPortrait({ src, name }: { src?: string; name: string }) {
  const [failedSrc, setFailedSrc] = useState<string>();
  return (
    <div className="member-portrait">
      {src && failedSrc !== src ? (
        <img src={src} alt={name} width={300} height={300} loading="lazy" decoding="async" onError={() => setFailedSrc(src)} />
      ) : <UserRound size={54} strokeWidth={1.15} aria-hidden="true" />}
    </div>
  );
}

export function MemberGrid({ members }: { members: { name: string; role: string; photo?: string }[] }) {
  return (
    <ul className="member-grid" role="list">
      {members.map(({ name, role, photo }) => (
        <li className="member-card" key={`${name}-${role}`}>
          <MemberPortrait name={name} {...(photo ? { src: photo } : {})} />
          <div className="member-info"><h3>{name}</h3><p>{role}</p></div>
        </li>
      ))}
    </ul>
  );
}
