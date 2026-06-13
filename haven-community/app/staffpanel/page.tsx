// Esempio per recuperare le richieste dal DB e mostrarle nel pannello
import { prisma } from '@/lib/prisma'; // Assumendo che configuri il client Prisma

export default async function StaffPanel() {
  const requests = await prisma.request.findMany({ orderBy: { createdAt: 'desc' } });

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-6">Pannello Staff</h1>
      {requests.map(req => (
        <div key={req.id} className="bg-[#111] p-4 border border-[#222] mb-2 flex justify-between">
          <span>{req.username} - {req.type}</span>
          <div className="flex gap-2">
            <button className="bg-green-600 px-2">Accetta</button>
            <button className="bg-red-600 px-2">Rifiuta</button>
          </div>
        </div>
      ))}
    </div>
  );
}