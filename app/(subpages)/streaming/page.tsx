import { Suspense } from "react";
import { JokesListSkeleton } from "../components/JokesListSkeleton";
import { JokesListServer } from "../components/JokesListServer";
import { AddEventTrigger } from "../analytics/AddEventTrigger";

export const dynamic = "force-dynamic";

export default async function StreamingPage() {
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
        <Suspense fallback={<JokesListSkeleton />}>
          <JokesListServer />
        </Suspense>
      </div>
    </div>
  );
}
