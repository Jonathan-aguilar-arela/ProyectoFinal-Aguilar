function QuienesSomos() {
  return (
    <div className="min-h-screen bg-base-200 text-base-content">
      <section className="max-w-5xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold mb-2">Quiénes Somos</h1>

        <p className="text-sm opacity-70 mb-6">
          Inicio / Quiénes somos
        </p>

        <div className="rounded-xl overflow-hidden shadow-lg border border-base-300 mb-8">
          <img
            src="https://img.global.news.samsung.com/ar/wp-content/uploads/2022/04/20220408_103514.jpg"
            alt="Atención al cliente en tienda de tecnología"
            className="w-full h-72 object-cover"
          />
        </div>

        <div className="bg-base-100 rounded-xl shadow-md p-6 border border-base-300">
          <h2 className="text-2xl font-bold mb-4 text-primary">
            Conoce más sobre JAABSTORE
          </h2>

          <p className="mb-4 leading-relaxed">
            JAABSTORE es una tienda fisica y online especializada en la venta de celulares
            modernos, ofreciendo equipos de marcas reconocidas como Apple,
            Samsung, Xiaomi, Motorola, Honor y Huawei.
          </p>

          <p className="mb-4 leading-relaxed">
            Nuestro objetivo es brindar productos de calidad, buena atención y
            una experiencia de compra rápida, segura y confiable. Trabajamos para
            que cada cliente encuentre el celular ideal según sus necesidades,
            presupuesto y estilo de vida.
          </p>

          <p className="leading-relaxed">
            En JAABSTORE creemos que la tecnología debe estar al alcance de todos,
            por eso ofrecemos variedad de modelos, información clara y un proceso
            de compra sencillo para nuestros usuarios.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 mt-8">
          <div className="card bg-base-100 shadow-md border border-base-300">
            <div className="card-body">
              <h3 className="card-title text-primary">Misión</h3>

              <p>
                Ofrecer celulares de calidad con una atención rápida, confiable y
                orientada a la satisfacción del cliente.
              </p>
            </div>
          </div>

          <div className="card bg-base-100 shadow-md border border-base-300">
            <div className="card-body">
              <h3 className="card-title text-primary">Visión</h3>

              <p>
                Ser una tienda online reconocida por brindar tecnología móvil,
                confianza y una excelente experiencia de compra.
              </p>
            </div>
          </div>

          <div className="card bg-base-100 shadow-md border border-base-300">
            <div className="card-body">
              <h3 className="card-title text-primary">Valores</h3>

              <p>
                Responsabilidad, confianza, calidad, innovación y compromiso con
                cada uno de nuestros clientes.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default QuienesSomos