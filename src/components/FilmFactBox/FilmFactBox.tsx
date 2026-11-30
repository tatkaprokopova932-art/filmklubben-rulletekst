import type { Review } from '@/payload-types'
import DiceRating from '@/components/DiceRating/DiceRating'
import './FilmFactBox.css'

type FilmFactBoxProps = {
    review: Review
}

export default function FilmFactBox({ review }: FilmFactBoxProps) {
    return (
        <section className="film-fact-box">
            <h2>Film Facts</h2>

            <p>Film Title: {review.filmTitle}</p>
            <p>Director: {review.director}</p>
            <p>Duration: {review.duration} minutes</p>
            <p>Age Rating: {review.ageRating}+</p>
            <p>Main Actors: {review.mainActors}</p>
            <p>
                Rating: <DiceRating rating={review.rating} /> {review.rating}/6
            </p>
        </section>
    )
}