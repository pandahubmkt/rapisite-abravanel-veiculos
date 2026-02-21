import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/95 backdrop-blur-sm border-b border-[#2d2d2d]">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.jpg"
              alt="Abravanel Veículos"
              width={50}
              height={50}
              className="rounded-lg"
            />
            <span className="text-xl font-bold text-white">ABRAVANEL<span className="text-[#f5c300]">VEÍCULOS</span></span>
          </div>
          <a
            href="https://wa.me/5515997970408"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#f5c300] text-black px-5 py-2 rounded-full font-semibold hover:bg-[#ffd700] transition-colors"
          >
            Fale Conosco
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#f5c300]/5 to-transparent"></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center py-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="text-white">Seu </span>
              <span className="text-[#f5c300]">Veículo Semi Novo</span>
              <span className="text-white"> Ideal</span>
            </h1>
            <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-8">
              Veículos revisados, com garantia e o melhor atendimento da região. 
              A melhor avaliação na troca você encontra aqui!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/5515997970408"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#f5c300] text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-[#ffd700] transition-colors"
              >
                Ver Veículos Disponíveis
              </a>
              <a
                href="#contato"
                className="border-2 border-[#f5c300] text-[#f5c300] px-8 py-4 rounded-full font-bold text-lg hover:bg-[#f5c300] hover:text-black transition-colors"
              >
                Avaliar Meu Carro
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section className="py-16 px-4 bg-[#1a1a1a]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Por Que Escolher a <span className="text-[#f5c300]">Abravanel Veículos</span>?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#2d2d2d] p-6 rounded-2xl text-center hover:transform hover:scale-105 transition-transform">
              <div className="w-16 h-16 bg-[#f5c300] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">Veículos Revisados</h3>
              <p className="text-gray-400">Todos os veículos passam por revisão completa antes da venda</p>
            </div>
            <div className="bg-[#2d2d2d] p-6 rounded-2xl text-center hover:transform hover:scale-105 transition-transform">
              <div className="w-16 h-16 bg-[#f5c300] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">Garantia</h3>
              <p className="text-gray-400">Garantia incluída para sua tranquilidade e segurança</p>
            </div>
            <div className="bg-[#2d2d2d] p-6 rounded-2xl text-center hover:transform hover:scale-105 transition-transform">
              <div className="w-16 h-16 bg-[#f5c300] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">Melhor Atendimento</h3>
              <p className="text-gray-400">Equipe treinada para oferecer a melhor experiência de compra</p>
            </div>
            <div className="bg-[#2d2d2d] p-6 rounded-2xl text-center hover:transform hover:scale-105 transition-transform">
              <div className="w-16 h-16 bg-[#f5c300] rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">Melhor Avaliação</h3>
              <p className="text-gray-400">A melhor avaliação do mercado na troca do seu veículo</p>
            </div>
          </div>
        </div>
      </section>

      {/* Veículos em Destaque */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Veículos em <span className="text-[#f5c300]">Destaque</span>
          </h2>
          <p className="text-gray-400 text-center mb-12">veículos selecionados com as melhores condições</p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Vehicle Card 1 */}
            <div className="bg-[#1a1a1a] rounded-2xl overflow-hidden hover:transform hover:scale-105 transition-transform border border-[#2d2d2d]">
              <div className="relative h-48 bg-gradient-to-br from-[#2d2d2d] to-[#1a1a1a] flex items-center justify-center">
                <svg className="w-24 h-24 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 002 12v4c0 .6.4 1 1 1h2m7 0h2c.6 0 1-.4 1-1v-3c0-.9.7-1.7 1.5-1.9C21.3 10.6 24 10 24 10s1.3-1.4 2.2-2.3c.5-.4 1.1-.7 1.8-.7H19c.6 0 1.1.4 1.4.9l1.4 2.9A3.7 3.7 0 0022 12v4c0 .6-.4 1-1 1h-2" />
                </svg>
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold text-white mb-2">Diversos Modelos Disponíveis</h3>
                <p className="text-gray-400 text-sm mb-4">Carros, SUVs, pickups e muito mais</p>
                <a
                  href="https://wa.me/5515997970408?text=Olá!+Gostaria+de+ver+os+veículos+disponíveis."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-[#f5c300] text-black text-center py-3 rounded-full font-semibold hover:bg-[#ffd700] transition-colors"
                >
                  Ver Detalhes
                </a>
              </div>
            </div>

            {/* Vehicle Card 2 */}
            <div className="bg-[#1a1a1a] rounded-2xl overflow-hidden hover:transform hover:scale-105 transition-transform border border-[#2d2d2d]">
              <div className="relative h-48 bg-gradient-to-br from-[#2d2d2d] to-[#1a1a1a] flex items-center justify-center">
                <svg className="w-24 h-24 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 002 12v4c0 .6.4 1 1 1h2m7 0h2c.6 0 1-.4 1-1v-3c0-.9.7-1.7 1.5-1.9C21.3 10.6 24 10 24 10s1.3-1.4 2.2-2.3c.5-.4 1.1-.7 1.8-.7H19c.6 0 1.1.4 1.4.9l1.4 2.9A3.7 3.7 0 0022 12v4c0 .6-.4 1-1 1h-2" />
                </svg>
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold text-white mb-2">Financiamento Facilitado</h3>
                <p className="text-gray-400 text-sm mb-4">Parcelas que cabem no seu bolso</p>
                <a
                  href="https://wa.me/5515997970408?text=Olá!+Gostaria+de+informações+sobre+financiamento."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-[#f5c300] text-black text-center py-3 rounded-full font-semibold hover:bg-[#ffd700] transition-colors"
                >
                  Ver Detalhes
                </a>
              </div>
            </div>

            {/* Vehicle Card 3 */}
            <div className="bg-[#1a1a1a] rounded-2xl overflow-hidden hover:transform hover:scale-105 transition-transform border border-[#2d2d2d]">
              <div className="relative h-48 bg-gradient-to-br from-[#2d2d2d] to-[#1a1a1a] flex items-center justify-center">
                <svg className="w-24 h-24 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 002 12v4c0 .6.4 1 1 1h2m7 0h2c.6 0 1-.4 1-1v-3c0-.9.7-1.7 1.5-1.9C21.3 10.6 24 10 24 10s1.3-1.4 2.2-2.3c.5-.4 1.1-.7 1.8-.7H19c.6 0 1.1.4 1.4.9l1.4 2.9A3.7 3.7 0 0022 12v4c0 .6-.4 1-1 1h-2" />
                </svg>
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold text-white mb-2">Troca Facilitada</h3>
                <p className="text-gray-400 text-sm mb-4">Trocamos seu usado com a melhor avaliação</p>
                <a
                  href="https://wa.me/5515997970408?text=Olá!+Gostaria+de+avaliar+meu+veículo+para+troca."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-[#f5c300] text-black text-center py-3 rounded-full font-semibold hover:bg-[#ffd700] transition-colors"
                >
                  Ver Detalhes
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-[#f5c300]/10 to-[#ffd700]/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Pronto para encontrar o <span className="text-[#f5c300]">veículo dos seus sonhos</span>?
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            Entre em contato agora mesmo pelo WhatsApp e conheça nossas opções!
          </p>
          <a
            href="https://wa.me/5515997970408"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-[#f5c300] text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-[#ffd700] transition-colors"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Chamar no WhatsApp
          </a>
        </div>
      </section>

      {/* Contato */}
      <section id="contato" className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Entre em <span className="text-[#f5c300]">Contato</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-[#1a1a1a] p-8 rounded-2xl border border-[#2d2d2d]">
              <h3 className="text-xl font-bold mb-6 text-white">Fale Conosco</h3>
              <div className="space-y-4">
                <a
                  href="https://wa.me/5515997970408"
                  className="flex items-center gap-4 text-gray-300 hover:text-[#f5c300] transition-colors"
                >
                  <div className="w-10 h-10 bg-[#2d2d2d] rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                  </div>
                  <span>(15) 99797-0408</span>
                </a>
                <div className="flex items-center gap-4 text-gray-300">
                  <div className="w-10 h-10 bg-[#2d2d2d] rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <span>Região de Sorocaba/SP</span>
                </div>
              </div>
            </div>
            <div className="bg-[#1a1a1a] p-8 rounded-2xl border border-[#2d2d2d]">
              <h3 className="text-xl font-bold mb-6 text-white">Horário de Atendimento</h3>
              <div className="space-y-2 text-gray-300">
                <p>Segunda a Sexta: 9h às 18h</p>
                <p>Sábado: 9h às 13h</p>
                <p className="text-[#f5c300] mt-4">Visitas mediante agendamento</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-[#2d2d2d]">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Image
              src="/logo.jpg"
              alt="Abravanel Veículos"
              width={40}
              height={40}
              className="rounded-lg"
            />
            <span className="text-lg font-bold text-white">ABRAVANEL<span className="text-[#f5c300]">VEÍCULOS</span></span>
          </div>
          <p className="text-gray-500 text-sm">
            © 2026 Abravanel Veículos. Todos os direitos reservados.
          </p>
          <p className="text-gray-600 text-xs mt-2">
            Veículos semi novos com qualidade e garantia
          </p>
        </div>
      </footer>
    </main>
  );
}
