import { useEffect, useRef } from 'react';

export default function ChatWidget() {
  const containerRef = useRef(null);

  useEffect(() => {
    let isMounted = true;
    const container = containerRef.current;

    import(/* @vite-ignore */ 'https://cdn.jsdelivr.net/npm/@n8n/chat/dist/chat.bundle.es.js').then(
      ({ createChat }) => {
        if (!isMounted || !container) return;

        container.innerHTML = '';

        createChat({
          webhookUrl:
            'https://agente-simulacion-gcba.onrender.com/webhook/6ca0c736-a378-4871-ba0e-df3fdad9236f/chat',
          target: container,
          mode: 'window',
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
      if (container) {
        container.innerHTML = '';
      }
      document
        .querySelectorAll('[class*="n8n-chat"], .chat-window-wrapper')
        .forEach((el) => {
          if (!container?.contains(el)) el.remove();
        });
    };
  }, []);

  return <div ref={containerRef} id="siges-n8n-chat" />;
}
