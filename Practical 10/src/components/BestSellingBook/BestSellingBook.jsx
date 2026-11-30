import './BestSellingBook.css';

function BestSellingBook() {
    return (
        <div className="best-selling-book">
            <div className="text_1_1">
                <p className="Amazon">Over 4000 Amazon Reviews</p>
                <h className="best-selling-title cormorant-garamond">
                   Best <br />
                   selling <br />
                   book</h>
                <p className="book-description google-sans-flex">Our bookstore is a welcoming place for readers, writers, and curious minds.</p>
                <button className="google-sans-flex">View more</button>
            </div>
            <img src='/src/assets/two-new-books-wrappers-4.jpg' alt='two-new-books-wrappers-4' className='book_1_image'></img>
        </div>
    )
}

export default BestSellingBook