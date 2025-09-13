import { AddEventTrigger } from "../analytics/AddEventTrigger";
import { JokesListServer } from "../components/JokesListServer";

export const dynamic = "force-dynamic";

export default async function SSRPage() {
  return (
    <div className="flex flex-col items-center">
      <div className="w-full max-w-2xl mt-4">
        <AddEventTrigger
          event={{
            name: "Fetching jokes started",
            time: performance.now(),
          }}
          mode="server"
        />
        <JokesListServer />
      </div>
    </div>
  );
}
