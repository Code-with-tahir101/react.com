export default function Navigation(){
    return(
        <>
         <nav>
                <div className="logo">
                    <img style={{ width: '80px',cursor:'pointer' }} src="/images/logo.webp" alt="" />
                </div>
                <ul>
                    <li>Menu</li>
                    <li>Location</li>
                    <li>About</li>
                    <li>Contact</li>
                </ul>

                <button className='btn'>Login</button>
            </nav>
        </>
    )
}