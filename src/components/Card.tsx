import Image from "next/image"
import { IoLocationSharp } from "react-icons/io5";
import { FaRegCalendarAlt } from "react-icons/fa"
type Card={
    img:string,
    date:string,
    place:string,
    price:string
}
export const Card=({img,date,place,price}:Card)=>{

    return(
        <div className=" border-2  shadow-2xl bg-white">
            <Image
              alt="img"
              src={img}
              width={200}
              height={200}
              className="w-full"
            />
            <div className="flex flex-col gap-4 p-3">
                <div className="flex items-center gap-2">
                    <IoLocationSharp className="text-blue" />
                    <h1 className="text-[19px] font-[500] s">{place}</h1>

                </div>
                <div className="flex justify-between ">
                    <div className="flex gap-2 items-center text-gray text-[18px]">
                         <FaRegCalendarAlt/>
                          <h1 className="">{date}</h1>

                    </div>
                    <div className="bg-blue p-2 rounded-[5px] ">
                        <p className="text-white">{price}</p>
                    </div>
                   
                </div>
            </div>
        </div>

    )
}