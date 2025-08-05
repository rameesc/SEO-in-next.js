import Image from "next/image"
import Link from "next/link"




export const FooterLayout=()=>{

    return(
        <div className="w-full  flex bg-[#f8f9fa] border-t-2 mt-[100px]   justify-center items-center">
            <div className="container flex flex-col gap-6 py-[100px]">
                <div className="flex justify-between flex-wrap gap-5">

                    <div className="flex flex-col gap-5 ">
                        <Image
                           width={150}
                           height={150}
                           className="w-[100px]"
                          alt="img"
                          src={'/img/logo.png'}
                        />
                        <p className="text-gray max-w-[300px] leading-[25px]">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Deserunt, quia blanditiis. Voluptatibus, sed cumque! Porro voluptas nostrum aliquam neque autem!</p>
                        <p className="text-blue">Learn More</p>
                    </div>

                    <div className="flex flex-col gap-3">
                        <h1 className=" border-b-2 pb-1 border-blue">OUR COMPANY</h1>
                        <Link href={'/'} className="text-blue">About</Link>
                        <Link href={'/'} className="text-blue">News</Link>
                        <Link href={'/'} className="text-blue">Services</Link>
                        <Link href={'/'} className="text-blue">Our team</Link>
                        <Link href={'/'} className="text-blue">Career</Link>
                        <Link href={'/'} className="text-blue">Project</Link>
                    </div>
                    <div className="flex flex-col gap-3">
                        <h1 className="border-b-2 pb-1 border-blue">OUR SERVICES</h1>
                        <Link href={'/'} className="text-blue">Industial</Link>
                        <Link href={'/'} className="text-blue">Construction</Link>
                        <Link href={'/'} className="text-blue">Remodeling</Link>
                       
                    </div>
                    <div className="flex flex-col gap-3">
                        <h1 className="border-b-2 pb-1 border-blue">OUR COMPANY</h1>
                        <Link href={'/'} className="text-blue">Help Center</Link>
                        <Link href={'/'} className="text-blue">Support Community</Link>
                        <Link href={'/'} className="text-blue">Press</Link>
                        <Link href={'/'} className="text-blue">FAQ</Link>
                        <Link href={'/'} className="text-blue">Our partners</Link>
                       
                    </div>
                </div>
                <div className="text-center mt-[50px]">
                    <p className="text-gray">Copyright ©2025 All rights reserved | This template is made with  by Colorlib</p>
                </div>
            </div>
        </div>
    )
}