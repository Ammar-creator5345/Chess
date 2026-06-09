export const ShowTimer = (time: number) => {
  return (
    Math.floor(time / 60)
      .toString()
      .padStart(2, "0") +
    ":" +
    (time % 60).toString().padStart(2, "0")
  );
};
