import Link from "next/link";
import styles from "./deneyim-kayitlari/page.module.css";

export default function AdminNav({ active }) {
  const links = [
    { href: "/admin", label: "Ana Sayfa" },
    { href: "/admin/kayitlar", label: "Topluluk Kayıtları" },
    { href: "/admin/deneyim-kayitlari", label: "Deneyim Alanı Kayıtları" },
  ];

  return (
    <nav className={styles.nav}>
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={`${styles.navLink} ${active === link.href ? styles.navLinkActive : ""}`}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
