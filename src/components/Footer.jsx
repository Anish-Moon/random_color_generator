
const Footer = ({setColor}) => {

  return (
    <div className="footer">
      <button
        style={{ color: "black", backgroundColor: "violet" }}
        onClick={()=>setColor('violet')}
      >
        Violet
      </button>
      <button
        style={{ color: "white", backgroundColor: "indigo" }}
        onClick={()=>setColor('indigo')}
      >
        Indigo
      </button>
      <button
        style={{ color: "white", backgroundColor: "blue" }}
        onClick={()=>setColor('blue')}
      >
        Blue
      </button>
      <button
        style={{ color: "white", backgroundColor: "green" }}
        onClick={()=>setColor('green')}
      >
        Green
      </button>
      <button
        style={{ color: "black", backgroundColor: "yellow" }}
        onClick={()=>setColor('yellow')}
      >
        Yellow
      </button>
      <button
        style={{ color: "white", backgroundColor: "orange" }}
        onClick={()=>setColor('orange')}
      >
        Orange
      </button>
      <button
        style={{ color: "white", backgroundColor: "red" }}
        onClick={()=>setColor('red')}
      >
        Red
      </button>
    </div>
  );
};

export default Footer;