import { Metadata } from "next"
import { cache } from "react"
import { FetchData } from "../components/ShowTitle"

type TitlePage={
    params:Promise<{
       postId:string
    }>
}

const getData=cache(async (id:number)=>{
    const value=await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      const res=await value.json()

      return res

})

export async function generateStaticParams(){
            const value=await fetch('https://jsonplaceholder.typicode.com/posts')
             const res:FetchData[]=await value.json()
            

             return res.map(({id})=>({
                postId:id.toString()
             }))
}
export async function generateMetadata({params}:TitlePage):Promise<Metadata>{
          const {postId}=await params
         const res=await getData(+postId)
    return{
        title:res?.title,
        description:res?.body

    }
}

export default async function TitlePage({params}:TitlePage){
          const {postId}=await params
      const res=await getData(+postId)
            
    return(
        <div className="flex justify-center items-center flex-col gap-5 my-5">
            <h1 className=" font-bold text-[50px]">{res.title}</h1>
            <p className=" max-w-[400px] ">{res?.id}.{res?.body}</p>
        </div>
    )
}