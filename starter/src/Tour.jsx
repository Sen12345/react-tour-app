import React, { useState } from "react";

const Tour = ({ id, image, info, name, price, removeTour }) => {
  const [readMore, setReadMore] = useState(false);
  return (
    <article className="single-tour">
      <img src={image} alt={name} className="img" />
      <span className="tour-price">£{price}</span>
      <div className="tout-info">
        <h5>{name}</h5>
        <p onClick={() => setReadMore(!readMore)} className="delete">
          {readMore ? info : `${info.substring(0, 200)}`}
          {readMore ? (
            <span className="info-btn"> Read less</span>
          ) : (
            <span className="info-btn"> Read more.....</span>
          )}
        </p>

        <button
          type="button"
          onClick={() => removeTour(id)}
          className="btn btn-block delete"
        >
          Not interested?
        </button>
      </div>
    </article>
  );
};

export default Tour;
