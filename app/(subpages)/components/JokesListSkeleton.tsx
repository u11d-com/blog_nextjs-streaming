export const JokesListSkeleton = () => {
  return (
    <>
      <div className="flex-1 flex flex-col items-center py-12 px-4">
        <div className="grid gap-6 w-full max-w-2xl">
          {Array.from({ length: 10 }).map((_, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow-lg p-6 border border-blue-100 animate-pulse min-h-[110px] flex flex-col justify-center"
            >
              <div className="h-5 w-3/4 bg-blue-100 rounded mb-2" />
              <div className="h-4 w-1/2 bg-blue-200 rounded" />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
