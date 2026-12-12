
function Marquee() {

  const words = [
    'THICK SHAKES',
    'GOOD VIBES',
    'REAL FLAVOURS',
    'STAY EXTRA'
  ];

  return (
    <div className="marquee">

      <div className="marquee-track">

        {[0, 1].map(group => (

          <div
            className="marquee-group"
            key={group}
            aria-hidden={group === 1}
          >

            {words.map(word => (

              <div className="marquee-item" key={word}>

                <span>{word}</span>

                <span className="marquee-star">✦</span>

              </div>

            ))}

          </div>

        ))}

      </div>

    </div>
  );
}

export default Marquee;
