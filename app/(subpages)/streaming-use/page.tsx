import { Suspense } from "react";
import { JokesListSkeleton } from "../components/JokesListSkeleton";
import { AddEventTrigger } from "../analytics/AddEventTrigger";
import { fetchData } from "@/app/utils/fetchData";
import { JokesListClientUse } from "../components/JokesListClientUse";

export const dynamic = "force-dynamic";

export default async function StreamingUsePage() {
  const time = performance.now();
  const jokes = fetchData();

  return (
    <div className="flex flex-col items-center">
      <div className="w-full max-w-2xl mt-4">
        <AddEventTrigger
          event={{
            name: "Fetching jokes started",
            time,
          }}
          mode="server"
        />
        <Suspense fallback={<JokesListSkeleton />}>
          <JokesListClientUse jokesPromise={jokes} />
        </Suspense>
      </div>
    </div>
  );
}
