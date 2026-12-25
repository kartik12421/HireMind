import { FiDownload } from "react-icons/fi";
import { useReactToPrint } from "react-to-print";

function DownloadBtn({ docRef, user, setUser }) {
  const handlePdf = useReactToPrint({
    contentRef: docRef,
    documentTitle: "HireMind PDF",
  });

  const handleDownload = async () => {
    handlePdf();
  };

  return (
    <>
      <button
      onClick={handleDownload}
      className="flex items-center gap-2 rounded-lg bg-black px-3 py-2 text-s text-white">
        <FiDownload size={15} /> Download PDF
      </button>
    </>
  );
}

export default DownloadBtn;
