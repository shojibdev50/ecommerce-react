import "../App.css";
const Nav = () => {
    return(
        <div>
            <nav className="container">

                <div className="logo">
                     <img src="/Image/nike.png" alt="logo" />
                </div>

                 <ul>
                    <li href="#">Menu</li>
                    <li href="#">Location</li>
                    <li href="#">About</li>
                    <li href="#">Contact</li>
                 </ul>
              

              <button>Login</button>

            </nav>
        </div>
    )
}
export default Nav