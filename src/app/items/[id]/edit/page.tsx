import { EditScreen } from "@/components/ItemForm";

export default async function Page({ params }: PageProps<"/items/[id]/edit">) {
  const { id } = await params;
  return <EditScreen key={id} id={id} />;
}
