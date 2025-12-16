//  THAT IS REACT ICON IMPORT THAN USED ONLY 
import { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoLogoCss3 } from "react-icons/io";



export const Resnavbar = () => {

const[showMenu,setshowMenu]=useState(false);
const handlebuttonToggle=()=>{
    // click to make a button true hai to false kardo or false hai true kardo 

    setshowMenu(!showMenu);

}


    return (

        <header>
        <div className="container">
            <div className="grid navbargrid">
                <div className="logo">
                    SANJAY MAHATO <IoLogoCss3 />
                </div>
                <nav className={showMenu ? "menumobile" :"mobileweb"}>
                    <ul>
                        <li><a href="#">home</a></li>
                        <li><a href="#">action</a></li>
                        <li><a href="#">menu</a></li>
                        <li><a href="#">content</a></li>
                        <li><a href="#">contact</a></li>
                    </ul>
                </nav>
                <div className="home-menu">
                <button onClick={handlebuttonToggle}>

             <GiHamburgerMenu />

                </button>


                </div>
            </div>
        </div>
         
        </header>




    )
}