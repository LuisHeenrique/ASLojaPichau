import { AlertTriangle, RefreshCw } from 'lucide-react';

export function ErrorMessage({
  titulo = 'Não foi possível carregar os dados',
  mensagem = 'Verifique se a API simulada (JSON Server) está em execução na porta 3001.',
  onTentarNovamente,
}) {
  return (
    <div
      role="alert"
      className="max-w-xl mx-auto my-12 p-6 sm:p-8 rounded-2xl bg-red-950/40 border border-red-800/80 shadow-2xl text-center flex flex-col items-center"
    >
      <div className="w-14 h-14 rounded-full bg-red-900/60 border border-red-600/50 flex items-center justify-center text-red-400 mb-4 shadow-lg shadow-red-900/40">
        <AlertTriangle className="w-8 h-8" />
      </div>

      <h3 className="text-xl font-bold text-white mb-2">
        {titulo}
      </h3>

      <p className="text-sm text-red-200/90 mb-6 leading-relaxed">
        {mensagem}
      </p>

      {onTentarNovamente && (
        <button
          type="button"
          onClick={onTentarNovamente}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-pichau-red hover:bg-pichau-redHover text-white font-bold text-sm shadow-lg shadow-pichau-red/30 transition-all hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-pichau-red focus:ring-offset-2 focus:ring-offset-pichau-dark"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Tentar novamente</span>
        </button>
      )}
    </div>
  );
}
