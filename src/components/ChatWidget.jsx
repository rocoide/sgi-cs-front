import { useEffect } from 'react';

export default function ChatWidget() {
  useEffect(() => {
    let isMounted = true;

    import(/* @vite-ignore */ 'https://cdn.jsdelivr.net/npm/@n8n/chat/dist/chat.bundle.es.js').then(
      ({ createChat }) => {
        if (!isMounted || document.querySelector('.n8n-chat-widget')) return;

        createChat({
          webhookUrl:
            'https://agente-simulacion-gcba.onrender.com/webhook/6ca0c736-a378-4871-ba0e-df3fdad9236f/chat',
          initialMessages: [
            '¡Hola! Soy el asistente del Centro de Simulación. ¿Qué necesitás consultar?',
          ],
          i18n: {
            en: {
              title: 'Centro de Simulación',
              subtitle: 'Consultas de aulas, reservas y equipamiento',
              inputPlaceholder: 'Escribí tu consulta...',
            },
          },
        });
      }
    );

    return () => {
      isMounted = false;
      const widget = document.querySelector('.n8n-chat-widget');
      if (widget) widget.remove();
    };
  }, []);

  return null;
}
