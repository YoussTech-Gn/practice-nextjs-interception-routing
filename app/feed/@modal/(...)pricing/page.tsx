import Modal from "@/app/ui/modal";
import PricingContent from "@/app/ui/pricing-content";

export default function PricingModal() {
  return (
    <Modal title="Plans & pricing">
      <div className="mb-5 text-center">
        <p className="text-xl font-semibold tracking-tight">
          Make room for every moment.
        </p>
        <p className="mt-2 text-sm leading-6 text-zinc-400">
          Find the right space for your photography.
        </p>
      </div>
      <PricingContent />
    </Modal>
  );
}
