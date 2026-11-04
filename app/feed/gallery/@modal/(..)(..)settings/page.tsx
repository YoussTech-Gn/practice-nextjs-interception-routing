import Modal from "@/app/ui/modal";
import SettingsContent from "@/app/ui/settings-content";

export default function SettingsModal() {
  return (
    <Modal title="Settings">
      <p className="mb-5 text-sm leading-6 text-zinc-400">
        Manage your account and email preferences.
      </p>
      <SettingsContent />
    </Modal>
  );
}
