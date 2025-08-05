


export const Experience=()=>{

    const achivement=[
        {
            id:1,
            count:"349",
            title:"Number of Yacht"
        },
        {
            id:2,
            count:"7000+",
            title:"Customers Satisfied"
        },
        {
            id:3,
            count:"120",
            title:"Number of Staffs"
        },
        {
            id:4,
            count:"493",
            title:"Sea Destinations"
        },
        {
            id:5,
            count:"230",
            title:"Professional Sailors"
        },
    ]

    return(
        <div style={{objectFit:'cover'}} className="flex relative overLayer-bg  bg-fixed bg-[url(/img/hero_1.jpg)] bg-center justify-center w-full h-[280px] bg-red-200 my-[20px]">
            <div className="container  flex justify-between flex-wrap gap-5  items-center">

                {achivement.map((itme)=>(
                    <div key={itme.id}
                      className=" z-40 flex flex-col items-center">
                        <h1 className=" text-white font-bold text-[40px]">{itme.count}</h1>
                        <p className=" text-white text-[18px] font-[400]">{itme.title}</p>
                    </div>
                ))}
                
            </div>
        </div>
    )
}