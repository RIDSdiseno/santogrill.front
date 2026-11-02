export default function PoliticaPrivacidadPage() {
  return (
    <div className="bg-hueso min-h-screen py-16 px-6">
      <div className="mx-auto max-w-3xl">
        <p className="text-[12px] tracking-[0.1em] text-ceniza display font-bold mb-2">SANTO GRILL</p>
        <h1 className="display font-black text-4xl text-carbon mb-2">Política de Privacidad</h1>
        <p className="text-ceniza text-[13px] mb-10">Última actualización: 2 de noviembre de 2026</p>

        <div className="prose prose-sm max-w-none text-carbon space-y-8" style={{ lineHeight: 1.7 }}>

          <section>
            <h2 className="display font-black text-xl text-carbon mb-3">1. Responsable del tratamiento</h2>
            <p className="text-[15px]">
              Jonathan Andres Saavedra Flores E.I.R.L., RUT 77.794.151-8, con domicilio en Lote Santa Elena,
              Sitio 21, Batuco, Lampa, Región Metropolitana, Chile. Correo electrónico de contacto:{' '}
              <a href="mailto:santogrill.cl@gmail.com" className="text-brasa underline">santogrill.cl@gmail.com</a>.
            </p>
            <p className="text-[15px] mt-2">
              El sitio web <strong>santogrill.cl</strong> es operado bajo la marca Santo Grill Chile.
            </p>
          </section>

          <section>
            <h2 className="display font-black text-xl text-carbon mb-3">2. Datos que recopilamos</h2>
            <p className="text-[15px]">Recopilamos los siguientes datos personales, según la interacción que el usuario tenga con el sitio:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1 text-[15px]">
              <li><strong>Pedidos en tienda online:</strong> nombre, número de WhatsApp, correo electrónico (opcional), dirección de despacho y comuna.</li>
              <li><strong>Cotización de eventos:</strong> nombre, correo electrónico (opcional), teléfono (opcional), fecha del evento, lugar, número de personas y detalle del servicio.</li>
              <li><strong>Formulario de contacto:</strong> nombre, correo electrónico y mensaje.</li>
              <li><strong>Suscripción:</strong> nombre, correo electrónico y teléfono (opcional).</li>
              <li><strong>Datos de navegación:</strong> identificador anónimo de visitante, página visitada, resolución de pantalla, idioma del navegador y origen de referencia. No se almacena la dirección IP en claro.</li>
            </ul>
          </section>

          <section>
            <h2 className="display font-black text-xl text-carbon mb-3">3. Finalidad del tratamiento</h2>
            <ul className="list-disc pl-6 space-y-1 text-[15px]">
              <li>Procesar y gestionar pedidos y cotizaciones.</li>
              <li>Coordinar el despacho o la prestación del servicio de catering.</li>
              <li>Responder consultas enviadas a través del formulario de contacto.</li>
              <li>Enviar comunicaciones relacionadas con el estado del pedido.</li>
              <li>Ofrecer el descuento de suscriptor (5%) a quienes se registren voluntariamente.</li>
              <li>Analizar el tráfico del sitio para mejorar la experiencia de usuario (datos anonimizados).</li>
            </ul>
          </section>

          <section>
            <h2 className="display font-black text-xl text-carbon mb-3">4. Base legal</h2>
            <p className="text-[15px]">
              El tratamiento de sus datos se basa en: (a) la ejecución de una relación contractual o
              precontractual a solicitud del titular (pedidos y cotizaciones); (b) el consentimiento
              expreso del titular (suscripción y formulario de contacto); y (c) el interés legítimo
              del responsable en el análisis agregado y anónimo del tráfico web. La base legal de este
              tratamiento es la Ley N° 21.719 sobre Protección de la Vida Privada, vigente desde el
              1 de diciembre de 2026.
            </p>
          </section>

          <section>
            <h2 className="display font-black text-xl text-carbon mb-3">5. Comunicación de datos a terceros</h2>
            <p className="text-[15px]">Los datos personales no se venden ni se ceden a terceros con fines comerciales. Únicamente se comparten con:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1 text-[15px]">
              <li><strong>Getnet Chile (PlacetoPay):</strong> para el procesamiento seguro de pagos con tarjeta. Los datos de pago son tratados directamente por Getnet y no son almacenados por Santo Grill.</li>
              <li><strong>Proveedores de infraestructura:</strong> Railway (servidor backend) y Netlify (alojamiento web), ubicados fuera de Chile, con las garantías adecuadas según la ley aplicable.</li>
            </ul>
          </section>

          <section>
            <h2 className="display font-black text-xl text-carbon mb-3">6. Retención de datos</h2>
            <p className="text-[15px]">
              Los datos de pedidos y cotizaciones se conservan por un período de 5 años para efectos
              tributarios y de trazabilidad. Los mensajes de contacto se conservan por 1 año. Los datos
              de suscriptores se conservan mientras la suscripción esté activa o hasta que el titular
              solicite su eliminación.
            </p>
          </section>

          <section>
            <h2 className="display font-black text-xl text-carbon mb-3">7. Derechos del titular</h2>
            <p className="text-[15px]">
              De conformidad con la Ley N° 21.719, el titular de los datos tiene derecho a acceder,
              rectificar, suprimir, oponerse y portar sus datos personales. Para ejercer estos derechos,
              puede escribir a{' '}
              <a href="mailto:santogrill.cl@gmail.com" className="text-brasa underline">santogrill.cl@gmail.com</a>{' '}
              indicando su nombre completo, el derecho que desea ejercer y, de ser necesario,
              una copia de su documento de identidad. Responderemos en un plazo máximo de 30 días hábiles.
            </p>
          </section>

          <section>
            <h2 className="display font-black text-xl text-carbon mb-3">8. Cookies</h2>
            <p className="text-[15px]">
              El sitio utiliza una cookie de sesión técnica y necesaria para mantener el estado del
              carrito de compras y la autenticación en el portal interno. Esta cookie no realiza
              seguimiento publicitario y desaparece al cerrar la sesión. No se utilizan cookies de
              terceros con fines de rastreo o publicidad.
            </p>
          </section>

          <section>
            <h2 className="display font-black text-xl text-carbon mb-3">9. Seguridad</h2>
            <p className="text-[15px]">
              Aplicamos medidas técnicas y organizativas razonables para proteger los datos personales
              frente a accesos no autorizados, pérdida o destrucción, incluyendo cifrado en tránsito
              (HTTPS/TLS), almacenamiento de contraseñas con hash seguro (Argon2) y acceso restringido
              a los datos por parte del personal autorizado.
            </p>
          </section>

          <section>
            <h2 className="display font-black text-xl text-carbon mb-3">10. Modificaciones</h2>
            <p className="text-[15px]">
              Esta política puede actualizarse en cualquier momento. La versión vigente se publica
              siempre en esta misma URL. Le recomendamos revisarla periódicamente.
            </p>
          </section>

          <section>
            <h2 className="display font-black text-xl text-carbon mb-3">11. Contacto</h2>
            <p className="text-[15px]">
              Para cualquier consulta relacionada con el tratamiento de sus datos personales, puede
              contactarnos en{' '}
              <a href="mailto:santogrill.cl@gmail.com" className="text-brasa underline">santogrill.cl@gmail.com</a>.
            </p>
          </section>

        </div>

        <div className="mt-12 pt-8 border-t border-borde/30 text-[12px] text-ceniza">
          Santo Grill Chile · Jonathan Andres Saavedra Flores E.I.R.L. · RUT 77.794.151-8
        </div>
      </div>
    </div>
  );
}
