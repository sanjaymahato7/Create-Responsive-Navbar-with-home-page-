import { FaPhoneAlt } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { MdContactPage } from "react-icons/md";
import footercontant from "../../src/API/Footerjson.json";

export const Footerfile=()=>{

    // now make the one object 
    // now objcet under to pass the component easily
    const iconMap={
        FaPhoneAlt:<FaPhoneAlt/>,
        FaLocationDot:<FaLocationDot/>,
        MdContactPage :<MdContactPage />


    };

    return (
<>
<footer className="footersection">
    <div className="footercontainer">
        <div className="grid gridthreecols">
        {
            footercontant.map((currElm)=>{
                const {icon,title,details}=currElm;
                return(
                    <>
            <div className="footercontant">
            <div className="icon">
            {/* that icon is show the key and pass under array */}
            {/* that is take easily one by one icon like key  */}
            {/* key mean unique name of react icon or anythings */}
                {iconMap[icon]}
            </div>
            <div className="footertext">
                <p>{title}</p>
                <p>{details}</p>
            </div>
            </div>


                    </>
                )
            })
        }
        
      
        </div>
    </div>
</footer>


        </>
    )
}