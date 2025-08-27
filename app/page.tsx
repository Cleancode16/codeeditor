
import prisma from "../lib/db";
export default async function Home() {
  const users=await prisma.user.findMany();
  return (
    <div className="">
     hello iam good
     {JSON.stringify(users)}
    </div>
  );
}
