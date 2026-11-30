import './Header.css';

function Header() {
    return (
        <header className="header">
            <img src="/src/assets/logo.png" alt="Logo" className="logo"></img>
            <div className="menu">
                <p style={{ color: '#c3eaea' }}>Home</p>
                <p>About</p>
                <p>Contact</p>
                <p>Page 1</p>
                <p>Page 2</p>
                <p>Store</p>
            </div>
            <img src="/src/assets/shopping-cart.png" alt="Shopping Cart" className="shopping-cart"></img>
        </header>
    )
}

export default Header