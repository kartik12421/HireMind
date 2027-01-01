import { FiDownload } from "react-icons/fi";
import { useReactToPrint } from "react-to-print";
import { useCoins } from "../../../apis/user.api.js";

function DownloadBtn({ docRef, user, setUser }) {
  const handlePdf = useReactToPrint({
    contentRef: docRef,
    documentTitle: "HireMind PDF",
  });

  const handleDownload = async () => {
    try {
      const coinResponse = await useCoins({
        coins: 10,
        action: "resume-builder",
      });
      setUser((prev) => ({
        ...prev,
        interviewCoins: coinResponse?.interviewCoins,
      }));

      handlePdf();
    } catch (error) {
      if (error.response?.status === 403) {
        return alert("Not have enough interview coins");
      }
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <>
      <button
        onClick={handleDownload}
        className="flex items-center gap-2 rounded-lg bg-black px-3 py-2 text-s text-white"
      >
        <FiDownload size={15} /> Download PDF
      </button>
    </>
  );
}

export default DownloadBtn;
