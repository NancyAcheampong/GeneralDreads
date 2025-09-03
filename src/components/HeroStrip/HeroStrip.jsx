import "./HeroStrip.css";
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import XIcon from '@mui/icons-material/X';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import KeyboardDoubleArrowRightIcon from '@mui/icons-material/KeyboardDoubleArrowRight';

function HeroStrip() {
  return (
    <div className="hero-strip">
      <div className="hero-box1">
        <div className="hero-feature">
          <img
            src="/bottleOfshampoo.jpg"
            className="shampoo-bootle"
            alt="shampoo bottle"
          />
          <button className="new-info">New Info</button>
          <div className="social-media-logos">
            <InstagramIcon className="instagram-logo"/>
            <XIcon className="x-logo"/>
            <FacebookIcon className="facebook-logo"/>
            <WhatsAppIcon className="whatsapp-logo"/>
          </div>
        </div>
        <div className="sticker">
          <img src="/Star 1.png" className="star" alt="star sticker" />
          <p className="new">New</p>
        </div>
        <div className="hero-box1-text">
          <p className="general">General deep cleansing shampoo</p>
          <p className="fda">Product Approved by FDA</p>
        </div>
      </div>
      <div className="hero-box2">
        
        <div className="hero-card">
          <img
            src="/salesperson.png"
            className="salesperson"
            alt="saleswoman holding products"
          />
          <p className="explore-text">
            Explore our new products
            <KeyboardDoubleArrowRightIcon className="arrows"/>
          </p>
        </div>
      </div>
      <div className="hero-box3">
        <img
          src="/lines-and-circles.png"
          className="lines-n-circles"
          alt="lines-n-circles-image"
        />

        <p className="info-content">
          At General dreadlocks salon, we provide more than you can imagine. You
          can check our services
        </p>

        <button className="services">
          <p className="service-text">Services</p>
        </button>
      </div>
    </div>
  );
}

export default HeroStrip;