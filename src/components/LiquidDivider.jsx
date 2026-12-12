
function LiquidDivider({
  from = '#FFF3E0',
  to = '#390B36'
}) {

  return (
    <div
      className="liquid-divider"
      style={{ backgroundColor: to }}
      aria-hidden="true"
    >

      <svg
        viewBox="0 0 1440 150"
        preserveAspectRatio="none"
      >

        <path
          fill={from}
          d="
            M0 0
            H1440
            V55
            C1350 110 1260 5 1160 65
            C1060 125 970 25 870 70
            C770 115 690 15 590 65
            C490 115 410 25 310 75
            C210 125 110 25 0 80
            Z
          "
        />

      </svg>

      <div
        className="liquid-drop drop-one"
        style={{ backgroundColor: from }}
      ></div>

      <div
        className="liquid-drop drop-two"
        style={{ backgroundColor: from }}
      ></div>

      <div
        className="liquid-drop drop-three"
        style={{ backgroundColor: from }}
      ></div>

    </div>
  );
}

export default LiquidDivider;
