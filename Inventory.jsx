import { useContext } from "react";
import { DataContext } from "../context/DataContext";
import * as XLSX from "xlsx";

function Inventory() {

  const context = useContext(DataContext) || {};
  const { setInventory = () => {} } = context;

  const handleUpload = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onload = (evt) => {
      const data = new Uint8Array(evt.target.result);
      const workbook = XLSX.read(data, { type: "array" });

      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const json = XLSX.utils.sheet_to_json(sheet);

      console.log("Inventory Data:", json); // ✅ DEBUG

      setInventory(json); // 🔥 IMPORTANT
    };

    reader.readAsArrayBuffer(file);
  };

  return (
    <div>
      <h2>Upload Inventory</h2>
      <input type="file" onChange={handleUpload} />
    </div>
  );
}

export default Inventory;