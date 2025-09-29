import React, { Component } from "react";

export class Newsitom extends Component {
    render() {
        let {title , Disc , ImgUrl , Newsurl} = this.props;
        return (
      <div> 
        <div className="card" style={{height:"550px"}}>
          <img src={!ImgUrl?"https://platform.theverge.com/wp-content/uploads/sites/2/2025/09/Jackery-Explorer-240D-deal.png?quality=90&strip=all&crop=0%2C10.732984293194%2C100%2C78.534031413613&w=1200":ImgUrl} className="card-img-top" alt="..." style={{}} />
          <div className="card-body">
            <h5 className="card-title">{title}...</h5>
            <p className="card-text" >
              {Disc}...
            </p>
            <a rel="noreferrer" href={Newsurl} target="_blank" className="btn btn-dark btn-md ">
              Read MOre
            </a>
          </div>
        </div>
      </div>
    );
  }
}

export default Newsitom;
