import Link from "next/link"
import { navMenu } from "."
import clsx from "clsx"



export const MobileMenu=({ menuopen,path,close}:{ menuopen:boolean,path:string,close:()=>void})=>{

    return(
        <div className={clsx(" top-[0px] lg:hidden fixed transition-all gap-3 flex flex-col duration-500 z-50 w-full p-5 h-[200px] bg-blue ",
            menuopen ?"translate-x-[0px]":"translate-x-[-1000px] "

        )}>  
               
               <h1 onClick={close} className="text-red-700 cursor-pointer absolute top-0 right-[20px] text-[35px]">x</h1>
            
             {navMenu.map((item)=>(
                    <li key={item.id}
                       className={clsx("list-none w-[100px]",
                                item.path==path && "border-b-2 border-white"
                                )}
                    >
                        <Link
                         onClick={close}
                         href={item.path}
                         className="font-bold text-white"
                        >{item.nav}</Link>                    
                    </li>
                ))}
            
        </div>
    )
}