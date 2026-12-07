import { notFound } from "next/navigation";
import ChatBox from "@/components/ChatBox";
import { MODULES, MODULE_IDS, isModuleId } from "@/lib/modules";

export function generateStaticParams() {
  return MODULE_IDS.map((id) => ({ module: id }));
}

export default function ChatPage({ params }: { params: { module: string } }) {
  const id = params.module;
  if (!isModuleId(id)) {
    notFound();
  }

  const info = MODULES[id];

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">{info.title}</h1>
        <p className="text-sm text-slate-600">{info.description}</p>
      </div>
      <ChatBox moduleId={info.id} starters={info.starters} />
    </div>
  );
}
