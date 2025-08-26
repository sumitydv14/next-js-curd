import { getServerSession } from "next-auth";
import Contact from "./contact/page";
import { authOptions } from "./api/auth/[...nextauth]/route";
export default async function Home() {
  const session= await getServerSession(authOptions)
  return (
    <>
    {session?.user?.name ? (
      <div className="">{session?.user?.name}</div>
    ): (
      <div>Not Logged in</div>
    )}
      <Contact />      
    </>

  );
}
