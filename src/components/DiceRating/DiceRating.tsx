type DiceRatingProps = {
  rating: number;
};

export default function DiceRating({ rating }: DiceRatingProps) {
  const dice = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

  return (
    <span aria-label={`Rating: ${rating} out of 6`}>{dice[rating - 1]}</span>
  );
}
