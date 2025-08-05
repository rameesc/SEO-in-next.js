import { Card } from "./Card"


export const Destination=()=>{


    const description=[
        {
            id:1,
            img:'/img/hero_1.jpg',
            date:'Sep, 05 - Oct, 15',
            place:'Croatia-Columbia',
            price:'$600'
        },
        {
            id:2,
            img:'/img/hero_2.jpg',
            date:'Sep, 05 - Oct, 15',
            place:'Croatia-Columbia',
            price:'$600'
        },
        {
            id:3,
            img:'/img/hero_1.jpg',
            date:'Sep, 05 - Oct, 15',
            place:'Croatia-Columbia',
            price:'$600'
        },
        {
            id:4,
            img:'/img/hero_2.jpg',
            date:'Sep, 05 - Oct, 15',
            place:'Croatia-Columbia',
            price:'$600'
        },
        {
            id:5,
            img:'/img/hero_1.jpg',
            date:'Sep, 05 - Oct, 15',
            place:'Croatia-Columbia',
            price:'$600'
        },
        {
            id:6,
            img:'/img/hero_2.jpg',
            date:'Sep, 05 - Oct, 15',
            place:'Croatia-Columbia',
            price:'$600'
        },
    ]

    return(
        <div className="flex justify-center  items-center w-full mt-[100px] bg-[#f8f9fa]">
            <div className="container flex flex-col justify-center items-center gap-5">
                <div className="flex flex-col justify-center gap-3 items-center">
                    <p className="text-blue">Destination</p>
                    <h1 className="text-[25px] ">Our Destination</h1>
                    <div className=" border-b-2  border-blue w-[50px]"/>
                </div>
                <div className=" grid  w-full mt-[50px] gap-6 grid-cols-[repeat(auto-fit,minmax(300px,1fr))]">
                    {description.map((item)=>(
                        <Card
                         key={item.id}
                         date={item.date}
                         img={item.img}
                         place={item.place}
                         price={item.price}
                        />
                    ))}

                </div>
            </div>
        </div>
    )
}