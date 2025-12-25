import type { ReactNode } from "react";

function ErrorComponent({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        fontWeight: "bold",
        color: "var(--rose-500)",
        marginTop: "2rem",
      }}
    >
      {children}
    </div>
  );
}

export default ErrorComponent;
