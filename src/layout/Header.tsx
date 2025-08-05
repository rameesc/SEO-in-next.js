'use client'
import Link from "next/link"
import { navMenu } from "."
import { IoMenu } from "react-icons/io5";
import { MobileMenu } from "./MobleMenu";
import { useState } from "react";
import clsx from "clsx";
import { usePathname } from "next/navigation";



export const Header=()=>{

    const [menuOpen,setMenuOpen]=useState(false)
    const path=usePathname()

   

    return(
        <div className="flex justify-center flex-col items-center bg-blue w-full h-[80px]">
            <div className="w-[50%] hidden lg:flex justify-between">
                {navMenu.map((item)=>(
                    <li key={item.id}
                        className={clsx("list-none",
                            item.path==path && "border-b-2 border-white"
                        )}
                    >
                        <Link 
                         href={item.path}
                         className="font-bold text-white"
                        >{item.nav}</Link>                    
                    </li>
                ))}
            </div>

            <IoMenu
            onClick={()=>setMenuOpen((m)=>!m)}
             className="self-end mr-4 text-[30px]  cursor-pointer lg:hidden"
            />
            <MobileMenu
             path={path}
             close={()=>setMenuOpen(false)}
             menuopen={menuOpen}
            />

        </div>
    )
}