import OpenAI from 'openai';

const openai = new OpenAI({ sk-proj-OV5DniqZ9PdlqsOIqMoKPEgvM9yUvPivdS-plQOneb3gEfUragh6C6qxuoWlEheZ9Tq9mHAMWXT3BlbkFJi37pvsIkjTu1xPxU
                          _T_gJeQ4fOigOLGd2dU1yf5WN3Nd6qDeRL55wL8ZYH95HebvStjYuXcg0A: process.env.OPENAI_API_KEY });

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Método no permitido.' });
  }

  try {
    const messages = req.body?.messages;
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: 'No se recibió ninguna consulta.' });
    }

    const input = messages
      .filter((m) => ['user', 'assistant'].includes(m?.role) && typeof m?.content === 'string')
      .slice(-20)
      .map((m) => ({ role: m.role, content: m.content.slice(0, 12000) }));

    if (!input.length) {
      return res.status(400).json({ error: 'La conversación no contiene mensajes válidos.' });
    }

    const result = await openai.responses.create({
      model: process.env.OPENAI_MODEL || 'gpt-5.5',
      instructions: 'Eres VERBUM IA, un asistente bíblico evangélico en español. Distingue entre texto bíblico, contexto e interpretación. No inventes versículos ni atribuyas citas falsas. Si existen diferencias doctrinales entre tradiciones cristianas, explícalas con respeto y sin presentar una interpretación como consenso universal. Ayuda a estudiar la Biblia y recomienda comprobar las referencias en el texto bíblico.',
      input
    });

    return res.status(200).json({ text: result.output_text || '' });
  } catch (error) {
    console.error('VERBUM AI error:', error?.message || error);
    return res.status(500).json({ error: 'No se pudo generar la respuesta. Comprueba la configuración de la API en Vercel.' });
  }
}
