import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div style={{ padding: 20 }}>
      <h2>404 - Not Found</h2>
      <Link to="/">Volver al inicio</Link>
    </div>
  );
}