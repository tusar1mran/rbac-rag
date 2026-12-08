import { Dashboard } from "@/components/dashboard";
import { SiteHeader } from "@/components/site-header";

export default function Page() {
  return (
    <>
      <SiteHeader active="dashboard" />
      <Dashboard />
    </>
  );
}
