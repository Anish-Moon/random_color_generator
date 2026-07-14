import { useState } from 'react'
import './App.css'
import Header from './components/Header';
import Footer from './components/Footer'

export default function RandomColor(){

    const [color,setColor] = useState("#000");

    return <div className='random__color--container' style={{ backgroundColor:color }} >
        <Header setColor={setColor} />
        <h1>{color}</h1>
        <Footer setColor={setColor} />
    </div>
}