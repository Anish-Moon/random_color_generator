import { useState } from "react"
import '../App.css'

export default function Header({setColor}){

    const [type,setType] = useState("hex");

    const randomUtility = (len) => {
        return Math.floor(Math.random()*len);
    }

    const generateHexColor = () => {
        const hex = [0,1,2,3,4,5,6,7,8,9,'A','B','C','D','E','F'];
        let hexColor = "#";

        for(let i=0;i<6;i++){
            hexColor += hex[randomUtility(hex.length)];
        }

        setColor(hexColor);
    }

    const generateRgbColor = () => {
        const r = randomUtility(256);
        const g = randomUtility(256);
        const b = randomUtility(256);

        setColor(`rgb(${r},${g},${b})`);
    }


    return <div className="header">
        <div className="header__btns">
            <button className="header__btns__btn"
            onClick={()=>setType("hex")}
            >
                {type==="hex"?"Hex Selected!":"Select Hex."}
            </button>
            <button className="header__btns__btn"
            onClick={()=>setType("rgb")}
            >
                {type==="rgb"?"Rgb Selected!":"Select Rgb."}
            </button>
            <button className="header__btns__btn"
            onClick={type==="hex"?generateHexColor:generateRgbColor}
            >Generate Color</button>
        </div>
    </div>
}