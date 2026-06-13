import { prisma } from "@/lib/prisma";

export default async function StaffPanel() {
  // Non serve 'req'. Prisma fa tutto qui.
  const requests = await prisma.request.findMany(); 

  return (
    <div>
      {requests.map((item) => (
        <div key={item.id}>{item.username}</div>
      ))}
    </div>
  );
}