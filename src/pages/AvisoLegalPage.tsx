export default function AvisoLegalPage() {
  return (
    <div className="bg-hueso min-h-screen py-16 px-6">
      <div className="mx-auto max-w-3xl">
        <p className="text-[12px] tracking-[0.1em] text-ceniza display font-bold mb-2">SANTO GRILL</p>
        <h1 className="display font-black text-4xl text-carbon mb-2">Aviso Legal</h1>
        <p className="text-ceniza text-[13px] mb-10">Última actualización: 2 de noviembre de 2026</p>

        <div className="space-y-8" style={{ lineHeight: 1.7 }}>

          <section>
            <h2 className="display font-black text-xl text-carbon mb-3">Identificación del titular</h2>
            <table className="w-full text-[15px] border-collapse">
              <tbody>
                {[
                  ['Razón social', 'Jonathan Andres Saavedra Flores E.I.R.L.'],
                  ['RUT', '77.794.151-8'],
                  ['Actividad', 'Venta al por menor de alimentos en comercios especializados'],
                  ['Domicilio', 'Lote Santa Elena, Sitio 21, Batuco, Lampa, Región Metropolitana, Chile'],
                  ['Marca comercial', 'Santo Grill Chile'],
                  ['Sitio web', 'santogrill.cl'],
                  ['Correo electrónico', 'santogrill.cl@gmail.com'],
                  ['Representante', 'Jonathan Saavedra'],
                ].map(([label, value]) => (
                  <tr key={label} className="border-b border-borde/20">
                    <td className="py-3 pr-6 text-ceniza font-medium w-40 align-top">{label}</td>
                    <td className="py-3 text-carbon font-medium">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section>
            <h2 className="display font-black text-xl text-carbon mb-3">Objeto del sitio</h2>
            <p className="text-[15px] text-carbon">
              El sitio web <strong>santogrill.cl</strong> tiene por objeto ofrecer información sobre los
              servicios de Santo Grill Chile —catering, asados a domicilio, eventos y venta de
              productos alimenticios ahumados— y permitir a los usuarios realizar pedidos en línea,
              solicitar cotizaciones de eventos y comunicarse con el equipo.
            </p>
          </section>

          <section>
            <h2 className="display font-black text-xl text-carbon mb-3">Propiedad intelectual</h2>
            <p className="text-[15px] text-carbon">
              Todos los contenidos del sitio —textos, imágenes, logotipos, diseño gráfico y código
              fuente— son propiedad de Jonathan Andres Saavedra Flores E.I.R.L. o de sus legítimos
              titulares, y están protegidos por la legislación chilena e internacional en materia de
              propiedad intelectual. Queda prohibida su reproducción, distribución o comunicación
              pública sin autorización expresa y por escrito del titular.
            </p>
          </section>

          <section>
            <h2 className="display font-black text-xl text-carbon mb-3">Responsabilidad</h2>
            <p className="text-[15px] text-carbon">
              Santo Grill Chile no se hace responsable de los daños o perjuicios derivados del uso
              incorrecto del sitio, de la interrupción temporal del servicio por causas de fuerza
              mayor, o de los contenidos de sitios externos a los que se pueda acceder a través de
              enlaces publicados en este sitio.
            </p>
          </section>

          <section>
            <h2 className="display font-black text-xl text-carbon mb-3">Ley aplicable y jurisdicción</h2>
            <p className="text-[15px] text-carbon">
              Las relaciones entre Santo Grill Chile y los usuarios del sitio web se rigen por la
              legislación chilena vigente. Para la resolución de cualquier controversia derivada del
              uso del sitio, ambas partes se someten a los tribunales competentes de la ciudad de
              Santiago, Chile, renunciando expresamente a cualquier otro fuero que pudiera corresponder.
            </p>
          </section>

          <section>
            <h2 className="display font-black text-xl text-carbon mb-3">Contacto</h2>
            <p className="text-[15px] text-carbon">
              Para cualquier consulta legal puede escribir a{' '}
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
