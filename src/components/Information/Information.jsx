import "./Information.css";
import infoTech from "../../infoTech";

function Information() {
   const firstColumn = infoTech.slice(0, 2);
  const secondColumn = infoTech.slice(2, 4);

  return (
    <div className="third-features">
      <div className="third-feature">
        {firstColumn.map((info) => (
          <div key={info.id} className={`third-feature-infotext1 ${info.classType}`}>
            <p className="infotext-number">{info.num}</p>
            <p className="infotext1-writeup">{info.title}</p>
            <p>{info.description}</p>
          </div>
        ))}
        </div>
         <div class="third-feature-info2">
                <img
                  src="/stolen-picture.png"
                  class="picture-stolen"
                  alt="products arranged"
                />
              </div>
        <div className="third-feature">
        {secondColumn.map((info) => (
          <div key={info.id} className={`third-feature-infotext2 ${info.classType}`}>
            <p className="infotext-number">{info.num}</p>
            <p className="infotext1-writeup">{info.title}</p>
            <p className="third-feature-infotext3">{info.description}</p>
          </div>
        ))}
        </div>
    </div>  
  );
}

export default Information;
