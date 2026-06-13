import { NextResponse } from 'next/server';
import axios from 'axios';

export async function POST(req: Request) {
  const body = await req.json();
  const { type, username, message } = body;

  try {
    await axios.post(process.env.DISCORD_WEBHOOK_URL!, {
      embeds: [{
        title: `Nuova Richiesta: ${type}`,
        color: 0x00d4ff,
        fields: [
          { name: 'Utente', value: username, inline: true },
          { name: 'Messaggio', value: message, inline: false }
        ],
        timestamp: new Date(),
      }]
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false }, { status: 500 });
  }
}