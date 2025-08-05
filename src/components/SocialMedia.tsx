import Image from "next/image"
import { SocilaIcon } from "./SocialIcon"

import { RiSendPlaneFill } from "react-icons/ri";
import { IoCall } from "react-icons/io5";
import { MdEmail } from "react-icons/md";

export const SocialMedia=()=>{
    
    return(
        <div className=" hidden md:flex  justify-center items-center w-full h-[100px] bg-white">
            <div className="container  flex justify-between items-center">
                <div>
                    <Image
                      alt="logo"
                      src={'/img/logo.png'}
                      width={100}
                      height={100}
                    />
                </div>

                <SocilaIcon
                 title="San Francisco"
                 des="Mountain View, Fake st., CA"
                 Icon={<RiSendPlaneFill/>
                

                 }
                />
                <SocilaIcon
                 title="000 209 392 312"
                 des="Toll free"
                 Icon={<IoCall/>
                

                 }
                />
                <SocilaIcon
                 title="info@gmail.com"
                 des="Gournadi, 1230 Bariasl"
                 Icon={<MdEmail/>
                

                 }
                />
            </div>
       
        </div>
    )
}