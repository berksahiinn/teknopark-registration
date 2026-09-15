import ExperienceForm from "./ExperienceForm";
import styles from "./page.module.css";

export default function ExperienceAreaPage() {
  return (
    <div className={styles.page}>
      <main className={styles.container}>
        <ExperienceForm />
      </main>
    </div>
  );
}