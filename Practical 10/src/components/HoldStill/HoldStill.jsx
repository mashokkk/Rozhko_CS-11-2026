import './HoldStill.css';
import book8 from '/src/assets/book-8.png'

function HoldStill(){
    return (
        <div className='hold-still'>
            <img src={book8} className='img8'></img>
            <div className='text_1_4'>
                <h3 className='cormorant-garamond h3'>Hold Still</h3>
                <p className='cormorant-garamond p3'>By Jonah Reeves</p>
                <p className='google-sans-flex p1'>Through short essays and personal observations, Hold Still invites readers to pause, breathe, and become more present. This thoughtful collection is ideal for anyone looking tor calm, clarity, and a more Intentional approach to daily lite.</p>
                <p className='p2'><span style={{fontWeight: 'bold'}}>Genre:</span> Essays & Reflections</p>
                <p className='p2'><span style={{fontWeight: 'bold'}}>Price:</span> $26.00</p>
            </div>
        </div>
    )
}

export default HoldStill