import { createRoot } from "react-dom/client";
import ProductList from "./src/components/ProductList"
const rootDOM = document.getElementById("root");
const root = createRoot(rootDOM);
root.render(<ProductList/>)