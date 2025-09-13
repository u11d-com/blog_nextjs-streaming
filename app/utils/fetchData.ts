export const fetchData = async () => {
  await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulate network delay

  const response = await fetch(
    "https://official-joke-api.appspot.com/jokes/random/25"
  );
  return response.json();
};
