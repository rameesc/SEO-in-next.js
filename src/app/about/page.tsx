import { Metadata } from "next";
import { ShowTitle } from "./components/ShowTitle";


export const metadata: Metadata = {
  title:"About",
  description: "My water boat site",
};
export default function AboutPage(){

    

    return(
        <div className="flex justify-center items-center my-5">
            <ShowTitle/>
        </div>
    )
}