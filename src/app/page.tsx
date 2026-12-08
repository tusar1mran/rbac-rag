import { Chat } from "@/components/chat";
import { SiteHeader } from "@/components/site-header";

export default function Page() {
  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      <SiteHeader active="chat" />
      <Chat />
    </div>
  );
}
