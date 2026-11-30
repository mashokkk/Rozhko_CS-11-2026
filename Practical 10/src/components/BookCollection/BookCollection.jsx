import './BookCollection.css';
import book1 from '/src/assets/book-1.png'
import book2 from '/src/assets/book-2.png'
import book3 from '/src/assets/book-3.png'
import book4 from '/src/assets/book-4.png'
import book5 from '/src/assets/book-5.png'
import book6 from '/src/assets/book-6.png'

function BookCollection() {
    return (
        <div className="book-collection">
            <p className="h1 cormorant-garamond">Book Collection</p>
            <h className="h2 cormorant-garamond">My Books</h>
            <div className="book-collection-grid">
                <div className="book-item">
                    <img src={book1} alt="Book 1" className="book-collection-image" />
                    <p className="cormorant-garamond book-name">Quiet Bloom</p>
                    <p className="cost google-sans-flex"><span className="crossed google-sans-flex">$50.00</span> $24.00</p>
                    <div className=" button1 google-sans-flex">Add to Cart</div>
                </div>
                <div className="book-item">
                    <img src={book2} alt="Book 2" className="book-collection-image" />
                    <p className="cormorant-garamond book-name">Sea of Light</p>
                    <p className="cost google-sans-flex"><span className="crossed google-sans-flex">$20.00</span> $17.00</p>
                    <div className=" button1 google-sans-flex">Add to Cart</div>
                </div>
                <div className="book-item">
                    <img src={book3} alt="Book 3" className="book-collection-image" />
                    <p className="cormorant-garamond book-name">Golden Silence</p>
                    <p className="cost google-sans-flex"><span className="crossed google-sans-flex">$23.00</span> $12.00</p>
                    <div className=" button1 google-sans-flex">Add to Cart</div>
                </div>
                <div className="book-item">
                    <img src={book4} alt="Book 4" className="book-collection-image" />
                    <p className="cormorant-garamond book-name">House of Ferns</p>
                    <p className="cost google-sans-flex"><span className="crossed google-sans-flex">$25.00</span> $19.00</p>
                    <div className=" button1 google-sans-flex">Add to Cart</div>
                </div>
                <div className="book-item">
                    <img src={book5} alt="Book 5" className="book-collection-image" />
                    <p className="cormorant-garamond book-name">Soft Horizon</p>
                    <p className="cost google-sans-flex"><span className="crossed google-sans-flex">$25.00</span> $20.00</p>
                    <div className=" button1 google-sans-flex">Add to Cart</div>
                </div>
                <div className="book-item">
                    <img src={book6} alt="Book 6" className="book-collection-image" />
                    <p className="cormorant-garamond book-name">Morning Glass</p>
                    <p className="cost google-sans-flex"><span className="crossed google-sans-flex">$10.00</span> $7.00</p>
                    <div className=" button1 google-sans-flex">Add to Cart</div>
                </div>
            </div>
        </div>
    )
}   

export default BookCollection