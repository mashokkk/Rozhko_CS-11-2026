import './FeaturedBooks.css';
import book7 from '/src/assets/book-7.png'

function FeaturedBooks(){
    return (
        <div className='featured-books'>
            <div className='text_1_3'>
                <h3 className='cormorant-garamond h3'>Featured Books for Thoughtful Living</h3>
                <p className='google-sans-flex p1'>Discover a carefully selected collection or inspiring books about personal growth, creativity, nature, and the quiet moments that shape everyday life. Each title combines thoughtful writing with elegant botanical design, making <br/> these books meaningful reads and beautiful additions to <br/> any home library.</p>
                <p className='cormorant-garamond p2'>The Quiet Season</p>
                <p className='cormorant-garamond p3'>By Maya</p>
            </div>
            <img src={book7} className='img7'></img>
        </div>
    )
}

export default FeaturedBooks