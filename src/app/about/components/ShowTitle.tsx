
'use client'

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export type FetchData={
    body:string
    id:number
     title:string
    userId:number
}

export const ShowTitle=()=>{
    const [data,setData]=useState<FetchData[]>([])
    const [isLoading,setLoading]=useState(false)

    const route=useRouter()

    async function fetchData(){
        setLoading(true)
        

        try{
             const value=await fetch('https://jsonplaceholder.typicode.com/posts')
             const res=await value.json()
             setData(res)
         

        }catch(error:unknown){

          console.error("something went wrong")
        }finally{
            setLoading(false)
        }

      

    }
    useEffect(()=>{
        fetchData()
    },[])

    if(isLoading){

        return <p>Loading...</p>
    }

    return(
        <div className="flex flex-col gap-3">
            {data && data.map((item)=>(
                <div key={item?.id}>
                    <h1 className=" cursor-pointer" onClick={()=>route.push(`/about/${item?.id}`)}>
                       {item?.id}.{item.title}
                        </h1>
                </div>
            ))}

        </div>
    )
}