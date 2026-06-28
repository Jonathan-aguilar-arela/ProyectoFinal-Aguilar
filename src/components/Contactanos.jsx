function Contactanos() {
  return (
    <div className="min-h-screen bg-base-200 text-white">
      <section className="max-w-5xl mx-auto px-6 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-4">Contáctanos</h1>

          <p className="text-lg opacity-90 max-w-3xl mx-auto">
            En JAABSTORE queremos brindarte una atención rápida, clara y confiable.
            Si tienes dudas sobre precios, disponibilidad, modelos, marcas, formas
            de compra o características de algún celular, puedes comunicarte con
            nosotros y con gusto te ayudaremos.
          </p>
        </div>

        <div className="bg-base-100 border border-base-300 rounded-2xl shadow-lg p-8 mb-10">
          <h2 className="text-2xl font-bold mb-4 text-primary">
            Estamos para ayudarte
          </h2>

          <p className="text-base leading-relaxed mb-4">
            Nuestro equipo está preparado para orientarte en la elección del celular
            ideal según tus necesidades. Ya sea que busques un equipo para estudiar,
            trabajar, tomar buenas fotos, jugar, usar redes sociales o simplemente
            renovar tu celular, en JAABSTORE encontrarás opciones de marcas
            reconocidas como Apple, Samsung, Xiaomi, Motorola, Honor y Huawei.
          </p>

          <p className="text-base leading-relaxed">
            También puedes consultarnos por métodos de pago, tiempos de entrega,
            garantía, disponibilidad de colores, almacenamiento y recomendaciones
            según tu presupuesto. Nuestro objetivo es que tengas una experiencia de
            compra segura, sencilla y satisfactoria.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-base-100 border border-base-300 rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6 text-primary">
              Información de contacto
            </h2>

            <div className="space-y-5 text-base">
              <p>
                <strong>Correo:</strong> jonathan_abb@jaabstore.com
              </p>

              <p>
                <strong>Teléfono:</strong> +51 999 999 999
              </p>

              <p>
                <strong>WhatsApp:</strong> +51 999 999 999
              </p>

              <p>
                <strong>Dirección:</strong> La Victoria-Lima, Perú
              </p>

              <p>
                <strong>Horario de atención:</strong> Lunes a sábado de 9:00 a.m.
                a 7:00 p.m.
              </p>
            </div>
          </div>

          <div className="bg-base-100 border border-base-300 rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6 text-primary">
              Escríbenos tu consulta
            </h2>

            <form
              className="flex flex-col gap-4"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="text"
                placeholder="Nombre completo"
                className="input input-bordered w-full"
              />

              <input
                type="email"
                placeholder="Correo electrónico"
                className="input input-bordered w-full"
              />

              <input
                type="text"
                placeholder="Asunto"
                className="input input-bordered w-full"
              />

              <textarea
                placeholder="Escribe tu mensaje o consulta..."
                className="textarea textarea-bordered w-full h-32"
              ></textarea>

              <button className="btn btn-primary">
                Enviar mensaje
              </button>
            </form>
          </div>
        </div>

        <div className="mt-10 bg-base-100 border border-base-300 rounded-2xl shadow-lg p-8 text-center">
          <h2 className="text-2xl font-bold mb-4 text-primary">
            Compra con confianza en JAABSTORE
          </h2>

          <p className="text-base leading-relaxed max-w-3xl mx-auto">
            Nos preocupamos por ofrecer información clara, productos de calidad y
            una atención personalizada. Queremos que cada cliente se sienta seguro
            al momento de elegir su próximo celular y pueda encontrar el equipo que
            mejor se adapte a su estilo de vida.
          </p>
        </div>
      </section>
    </div>
  )
}

export default Contactanos