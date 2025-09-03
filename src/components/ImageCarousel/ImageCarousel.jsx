import "./ImageCarousel.css"

function ImageCarousel() {
  return <div className="first-box">
  
  <div className ="second-features" style= {{marginLeft: "80px"}}>
    <img src="/dreadgirl.png" alt="pretty girl in dreads" />
    <img src="/dreadgirl.png" alt="pretty girl in dreads" />
    <img src="/dreadgirl.png" alt="pretty girl in dreads" />
    {/* <img src="/dreadgirl.png" alt="pretty girl in dreads" /> */}
  </div>
  <div className="more-box">
    <button className="more-button">
      <p className="more-button-text">More hairstyles from general</p>
    </button>
  </div>
</div>;
}

export default ImageCarousel;