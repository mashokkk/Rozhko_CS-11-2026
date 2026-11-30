import './Footer.css';

function Footer() {
    return (
        <div className='footer'>
            <img src="/src/assets/logo.png" alt="Logo" className="logo_footer"></img>
            <div className='footer-grid'>
                <div className='Address'>
                    <p className='headline'>Address</p>
                    <p className='description google-sans-flex'>Leaf & Letter Books<br/>148 Willow Street<br/>Portland, OR 97205</p>
                </div>
                <div className='Opening-Hours'>
                    <p className='headline'>Opening Hours</p>
                    <p className='description google-sans-flex'>Monday–Friday: 9:00 AM–7:00 PM<br/>Saturday: 10:00 AM–6:00 PM<br/>Sunday: 11:00 AM–5:00 PM</p>
                </div>
                <div className='Contact'>
                    <p className='headline'>Contact</p>
                    <p className='description google-sans-flex'>Phone: +1 503 555 0148<br/>Email: hello@leafandletterbooks.com</p>
                </div>
                <div className='Send-Us-a-Message'>
                    <p className='headline'>Send Us a Message</p>
                    <p className='description google-sans-flex'>Looking for a particular title, planning a<br/>book-club order, or interested in an<br/>upcoming event?</p>
                </div>
            </div>
        </div>
    )
}

export default Footer