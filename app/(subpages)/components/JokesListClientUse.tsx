"use client";

import { AddEventTrigger } from "../analytics/AddEventTrigger";
import { use } from "react";

export const JokesListClientUse = ({
  jokesPromise,
}: {
  jokesPromise: Promise<never[]>;
}) => {
  const jokes = use(jokesPromise);

  return (
    <div className="flex-1 flex flex-col items-center py-12 px-4">
      <div className="grid gap-6 w-full max-w-2xl">
        {jokes.map((joke: { id: number; setup: string; punchline: string }) => (
          <div
            key={joke.id}
            className="bg-white rounded-xl shadow-lg p-6 border border-blue-100 hover:shadow-xl transition group"
          >
            <div className="text-lg font-semibold text-blue-800 mb-2 group-hover:text-blue-600 transition">
              {joke.setup}
            </div>
            <div className="text-base text-blue-700 italic group-hover:text-blue-900 transition">
              {joke.punchline}
            </div>
          </div>
        ))}
      </div>
      <AddEventTrigger
        event={{
          name: "Joke list rendered",
          time: performance.now(),
        }}
        mode="client"
      />
    </div>
  );
};
