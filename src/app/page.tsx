import { CarousalContainer } from "@/components/carousal/Carousal";
import { Destination } from "@/components/Destination";
import { Experience } from "@/components/Expirence";
import { ServicesItem } from "@/components/Services";
import { WelcomeOurSite } from "@/components/Welcome";


// export async function generateMetadata():Promise<Metadata>{

//   return {
//     title:`this my site created at ${new Date().getFullYear()}`
    
//   }
// }

export default function Home() {

  return (
    <div>
      <CarousalContainer/>
      <WelcomeOurSite/>
      <ServicesItem/>
      <Experience/>
      <Destination/>

    </div>
  );
}
