import Image from "next/image"



export const WelcomeOurSite=()=>{

    return(
        <div className="flex justify-center items-center my-[60px]" >
            <div className="container grid-cols-1 grid md:grid-cols-2 gap-5">
                <Image
                  alt="img"
                  src={'/img/hero_2.jpg'}
                  width={500}
                  height={200} 
                  className="w-[500px]"
                />
                <div className="flex flex-col gap-3">
                    <h1 className="text-blue ">About us</h1>
                    <h1 className="font-bold text-[25px]  ">Welcome To Our Webiste</h1>
                    <div className="border-b-2 w-[100px] border-1 border-black"/>
                    <div className="flex gap-5 flex-col text-gray-500">
                        <p className="text-[18px]">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quam nesciunt eos voluptatibus quos ducimus. Iure veniam aut non facilis blanditiis!</p>
                        <p className="text-[18px]">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quam nesciunt eos voluptatibus quos ducimus. Iure veniam aut non facilis blanditiis!</p>

                    </div>
                    <button className="w-[150px] bg-blue cursor-pointer p-3 rounded-[5px] text-white">LEARN MORE</button>
                    
                </div>
            </div>

        </div>
    )
}