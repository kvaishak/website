import styles from "./contact.module.css";
import * as Dialog from "@radix-ui/react-dialog";
import ContactContent from "./contactContent";

export default function Contact({ label, localOnly }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button type="button" className={styles.item}>
          <span className={styles.label}>{label}</span>
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className={styles.overlay} />
        <Dialog.Content className={styles.content} aria-describedby={undefined}>
          <div className={styles.heading}>
            <Dialog.Title className={styles.title}>Contact</Dialog.Title>
            <Dialog.Close asChild>
              <button type="button" className={styles.close}>Close</button>
            </Dialog.Close>
          </div>
          <ContactContent localOnly={localOnly} />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
