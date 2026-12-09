import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "E-Journal | Swami Vivekanand College of Pharmacy",
  description:
    "SVCP E-Journal - Journal of Advanced Pharmaceutical and Health Sciences Education and Research",
};

const EJOURNAL_URL = "https://editorialmanager.noobrogamer296.workers.dev/";

export default function EJournalPage() {
  return (
    <div className="fixed inset-0 m-0 h-dvh w-full overflow-hidden bg-white p-0">
      <iframe
        src={EJOURNAL_URL}
        title="SVCP E-Journal"
        className="block h-full w-full border-0"
        loading="eager"
      />
    </div>
  );
}
