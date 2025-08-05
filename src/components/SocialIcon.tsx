import React from "react"




type SocialIcon={
    Icon:React.JSX.Element
    title:string,
    des:string
}
export const SocilaIcon=({Icon,title,des}:SocialIcon)=>{

    return(
        <div className="flex  gap-2 ">
            <span className="w-[40px] h-[40px] rounded-[50px] bg-blue flex justify-center items-center text-white">{Icon}</span>
            <div>
                <h1 className="font-[500] text-[20px]">{title}</h1>
                <p className="text-gray text-sm">{des}</p>
            </div>

        </div>
    )
}