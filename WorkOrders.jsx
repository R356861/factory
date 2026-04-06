import { useContext } from "react";
import { DataContext } from "../context/DataContext";
import * as XLSX from "xlsx";

function WorkOrders() {
  const context = useContext(DataContext) || {};
  const { setOrders = () => {} } = context;

  const handleUpload = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onload = (evt) => {
      const data = new Uint8Array(evt.target.result);
      const workbook = XLSX.read(data, { type: "array" });

      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const json = XLSX.utils.sheet_to_json(sheet);

      setOrders(json); 
    };

    reader.readAsArrayBuffer(file);
  };

  return (
    <div>
      <h2>Upload Orders</h2>
      <input type="file" onChange={handleUpload} />
    </div>
  );
}

export default WorkOrders;