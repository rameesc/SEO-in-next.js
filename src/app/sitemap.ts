import { MetadataRoute } from "next";
import { FetchData } from "./about/components/ShowTitle";


export default async function sitemap():Promise<MetadataRoute.Sitemap>{

        const value=await fetch('https://jsonplaceholder.typicode.com/posts')
        const res:FetchData[]=await value.json()

        const postEntries:MetadataRoute.Sitemap=res.map(({id})=>({
            url:`${process.env.NEXT_PUBLIC_BASE_URL}/about/${id}`,
            //lastModified:new Date(),
            //changeFrequency:"yearly",
            //priority:
        }))

    return [
        {
            url:`${process.env.NEXT_PUBLIC_BASE_URL}`,
            lastModified:new Date()
        },
        {
            url:`${process.env.NEXT_PUBLIC_BASE_URL}/about`
        },
        {
            url:`${process.env.NEXT_PUBLIC_BASE_URL}/blog`
        },
        {
            url:`${process.env.NEXT_PUBLIC_BASE_URL}/contact`
        },
        {
            url:`${process.env.NEXT_PUBLIC_BASE_URL}/service`
        }
        ,
        ...postEntries
    ]
}