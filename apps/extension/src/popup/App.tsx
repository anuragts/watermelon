import { useConvexAuth } from "convex/react";
import { AuthScreen } from "./AuthScreen";
import { SaveLinkForm } from "./SaveLinkForm";

export function App() {
  const { isAuthenticated, isLoading } = useConvexAuth();

  if (isLoading) {
    return (
      <div style={{ padding: 24, textAlign: "center" }}>
        <p>Loading...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AuthScreen />;
  }

  return <SaveLinkForm />;
}
