function Blog() {
  return (
    <div className="min-h-screen bg-base-200 text-white">
      <section className="max-w-5xl mx-auto px-6 py-10">
        <h1 className="text-4xl font-bold mb-3">Blog JAABSTORE</h1>

        <p className="mb-8 text-base opacity-80">
          Noticias, consejos y novedades sobre celulares, tecnología móvil y el
          buen uso de los dispositivos.
        </p>

        <div className="flex flex-col gap-8">
          <article className="bg-base-100 border border-base-300 rounded-xl shadow-md p-5 flex flex-col md:flex-row gap-6 items-center">
            <div className="w-full md:w-72 h-48 flex-shrink-0">
              <img
                src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80"
                alt="Uso responsable del celular"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3">
                Buen uso del celular en la vida diaria
              </h2>

              <p className="leading-relaxed opacity-90">
                El celular es una herramienta muy útil para estudiar, trabajar,
                comunicarse y entretenerse. Sin embargo, es importante usarlo
                con responsabilidad, evitando pasar demasiadas horas frente a la
                pantalla y tomando descansos durante el día.
              </p>

              <p className="mt-3 leading-relaxed opacity-90">
                En JAABSTORE recomendamos controlar el tiempo de uso, cuidar la
                postura y evitar utilizar el celular antes de dormir para mejorar
                el descanso.
              </p>
            </div>
          </article>

          <article className="bg-base-100 border border-base-300 rounded-xl shadow-md p-5 flex flex-col md:flex-row gap-6 items-center">
            <div className="w-full md:w-72 h-48 flex-shrink-0">
              <img
                src="https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=900&q=80"
                alt="Nuevas tecnologías móviles"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3">
                Nuevas tecnologías en celulares
              </h2>

              <p className="leading-relaxed opacity-90">
                Los celulares modernos integran tecnologías cada vez más
                avanzadas, como conectividad 5G, inteligencia artificial,
                cámaras de alta resolución, pantallas más fluidas y baterías de
                mayor duración.
              </p>

              <p className="mt-3 leading-relaxed opacity-90">
                Estas mejoras permiten una experiencia más rápida, cómoda y
                completa para usuarios que buscan estudiar, trabajar, jugar o
                crear contenido desde su equipo móvil.
              </p>
            </div>
          </article>

          <article className="bg-base-100 border border-base-300 rounded-xl shadow-md p-5 flex flex-col md:flex-row gap-6 items-center">
            <div className="w-full md:w-72 h-48 flex-shrink-0">
              <img
                src="https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?auto=format&fit=crop&w=900&q=80"
                alt="Cuidado de la batería"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3">
                Consejos para cuidar la batería
              </h2>

              <p className="leading-relaxed opacity-90">
                Para alargar la vida útil de la batería, se recomienda evitar
                que el celular se descargue completamente todos los días y no
                dejarlo conectado muchas horas después de llegar al 100%.
              </p>

              <p className="mt-3 leading-relaxed opacity-90">
                También es recomendable usar cargadores de buena calidad,
                mantener el equipo lejos del calor excesivo y cerrar
                aplicaciones que no se estén utilizando.
              </p>
            </div>
          </article>

          <article className="bg-base-100 border border-base-300 rounded-xl shadow-md p-5 flex flex-col md:flex-row gap-6 items-center">
            <div className="w-full md:w-72 h-48 flex-shrink-0">
              <img
                src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=900&q=80"
                alt="Seguridad digital en celulares"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-3">
                Seguridad digital en tu celular
              </h2>

              <p className="leading-relaxed opacity-90">
                La seguridad del celular es muy importante, ya que en él
                guardamos fotos, contactos, redes sociales, correos y datos
                personales. Por eso, es recomendable usar contraseña, huella o
                reconocimiento facial.
              </p>

              <p className="mt-3 leading-relaxed opacity-90">
                También evita instalar aplicaciones desconocidas, no abras links
                sospechosos y mantén tu sistema actualizado para proteger mejor
                tu información.
              </p>
            </div>
          </article>
        </div>
      </section>
    </div>
  )
}

export default Blog