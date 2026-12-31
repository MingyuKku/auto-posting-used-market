import { PostScreen } from "@/components/PostScreen";

export default async function Page({ params }: PageProps<"/items/[id]">) {
  const { id } = await params;
  return <PostScreen key={id} id={id} />;
}
