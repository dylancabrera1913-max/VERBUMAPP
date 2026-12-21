VERBUM IA - DESPLIEGUE EN VERCEL

1. Sube el contenido de esta carpeta a tu repositorio de GitHub.
2. En Vercel, importa ese repositorio (o conecta el repositorio que ya utilizas).
3. En Vercel > Project > Settings > Environment Variables añade:
   OPENAI_API_KEY = tu clave NUEVA de OpenAI
   OPENAI_MODEL = gpt-5.5 (opcional; puedes cambiarlo por un modelo disponible en tu cuenta)
4. Guarda los cambios y vuelve a desplegar (Redeploy).
5. Abre tu web y entra en el apartado IA para probar una consulta.

IMPORTANTE:
- No pongas la API key en index.html, GitHub ni en el navegador.
- Revoca la clave que compartiste en el chat y genera otra nueva.
- La API de OpenAI se factura por uso y es independiente de la suscripción de ChatGPT.
- Si Vercel ya tiene un proyecto, asegúrate de subir api/chat.js en la raíz del proyecto y conservar index.html como página principal.
