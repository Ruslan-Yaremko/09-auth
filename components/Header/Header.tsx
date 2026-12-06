import Link from "next/link";
import styles from "./Header.module.css";
import AuthNavigation from "@/components/AuthNavigation/AuthNavigation";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          NoteHub
        </Link>

        <nav className={styles.navigation}>
          <Link href="/" className={styles.link}>
            Home
          </Link>

          <Link href="/notes/filter/all" className={styles.link}>
            Notes
          </Link>

          <ul>
            <AuthNavigation />
          </ul>
        </nav>
      </div>
    </header>
  );
}