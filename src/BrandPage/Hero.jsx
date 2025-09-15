const Hero = () =>{
    return(
        <main className="hero container">
            <div className="hero-content">
                <h1>SHOJIB SHOP</h1>
                <p>SHOJIB Shop! is your trusted place for quality products at affordable prices. We are committed to giving our customers the best shopping experience with a wide variety of items, friendly service, and reliable quality. Whether you are looking for daily essentials or something special, SHOJIB Shop is always ready to serve you with honesty and care.</p>


                  
                  <div className="hero-btn">
                    <button>SHOP NOW!</button>
                   <button className="c-btn">CaTeGORY</button>
                  </div>



                  <div className="shoping"> 
                   <p>always open</p>

                   <div className="hero-icon">
                    <img src="/Image/amazon.png" alt="" />
                    <img src="/Image/flipkart.png" alt="" />

                   </div>


                  </div>



            </div>
            <div className="hero-img">
                <img src="/Image/hero-image.png" alt="" />
            </div>
        </main>
    )
}

export default Hero