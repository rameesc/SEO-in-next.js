
import { FaSailboat } from "react-icons/fa6";
import { GiCaptainHatProfile } from "react-icons/gi";
export const ServicesItem=()=>{


    const service=[
        {
            id:1,
            title:'Luxuries Yacht',
            icon:<FaSailboat/>,
            des:'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Qui quia est adipisci similique excepturi cumque, accusantium repellat aliquam temporibus doloribus!'
        },
        {
            id:2,
            title:'30 Years of Experience',
            icon:<FaSailboat/>,
            des:'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Qui quia est adipisci similique excepturi cumque, accusantium repellat aliquam temporibus doloribus!'
        },
        {
            id:3,
            title:'Good Caption',
            icon:<GiCaptainHatProfile/>,
            des:'Lorem ipsum dolor, sit amet consectetur adipisicing elit. Qui quia est adipisci similique excepturi cumque, accusantium repellat aliquam temporibus doloribus!'
        },
    ]

    return(
        <div  className="flex justify-center items-center my-[100px]">
            <div className="container grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {service.map((item)=>(
                    <div 
                       className="flex flex-col gap-4"
                      key={item.id}>
                        <span className="text-6xl text-blue">{item.icon}</span>
                        <h1 className=" font-bold  text-[20px]">{item.title}</h1>
                        <p className=" max-w-[350px] text-gray-dark  leading-[30px] text-[17px]">{item.des}</p>

                    </div>
                ))}

            </div>
        </div>
    )
}