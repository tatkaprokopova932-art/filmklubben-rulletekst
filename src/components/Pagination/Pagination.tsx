import Link from 'next/link'

type PaginationProps = {
    currentPage: number
    totalPages: number
    basePath: string
}

export default function Pagination({
    currentPage,
    totalPages,
    basePath,
}: PaginationProps) {
    if (totalPages <= 1) return null

    return (
        <nav aria-label="Pagination">
            {currentPage > 1 && (
                <Link href={`${basePath}?page=${currentPage - 1}`}>
                    Previous
                </Link>
            )}

            <span>Page {currentPage} of {totalPages}</span>

            {currentPage < totalPages && (
                <Link href={`${basePath}?page=${currentPage + 1}`}>
                    Next
                </Link>
            )}
        </nav>
    )
}