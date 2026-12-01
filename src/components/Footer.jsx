import { ShieldCheck, Truck, CreditCard, Headphones } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-pichau-card border-t border-pichau-border mt-auto">
      {/* Vantagens estilo Pichau */}
      <div className="border-b border-pichau-border/60 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-pichau-dark border border-pichau-border text-pichau-red">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Entrega Expressa</h4>
                <p className="text-xs text-gray-400">Envio seguro para todo o Brasil</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-pichau-dark border border-pichau-border text-pichau-red">
                <CreditCard className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">15% OFF no PIX</h4>
                <p className="text-xs text-gray-400">Ou em até 12x sem juros</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-pichau-dark border border-pichau-border text-pichau-red">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Garantia Gamer</h4>
                <p className="text-xs text-gray-400">Produtos 100% originais</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-pichau-dark border border-pichau-border text-pichau-red">
                <Headphones className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white">Suporte Especializado</h4>
                <p className="text-xs text-gray-400">Atendimento gamer dedicado</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Direitos e Aviso Acadêmico */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-xs text-gray-400 space-y-2">
        <p>
          <strong className="text-gray-200">PICHAU GAMER - Mini E-commerce</strong> | Avaliação Semestral (AS) de Frontend com React & JSON Server.
        </p>
        <p className="text-gray-400">
          Aplicação demonstrativa com fins educacionais. Não realiza transações financeiras reais.
        </p>
      </div>
    </footer>
  );
}
