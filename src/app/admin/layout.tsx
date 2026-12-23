import "./admin.css";
import { Shell } from "./lang";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <Shell>{children}</Shell>;
}
