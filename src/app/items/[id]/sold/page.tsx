import { SoldScreen } from "@/components/SoldScreen";

export default async function Page({ params }: PageProps<"/items/[id]/sold">) {
  const { id } = await params;
  return <SoldScreen key={id} id={id} />;
}
