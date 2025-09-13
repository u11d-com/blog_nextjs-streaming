import { JokesListClient } from "../components/JokesListClient";

export const dynamic = "force-dynamic";

export default async function SSRPage() {
  return (
    <div className="flex flex-col items-center">
      <div className="w-full max-w-2xl mt-4">
        <JokesListClient />
      </div>
    </div>
  );
}
