import { Loader2 } from 'lucide-react';

export function LoadingSpinner({ mensagem = 'Carregando produtos...' }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center py-20 px-4 text-center"
    >
      <div className="relative">
        <div className="w-16 h-16 rounded-full border-4 border-pichau-border border-t-pichau-red animate-spin" />
        <Loader2 className="w-8 h-8 text-pichau-red absolute inset-0 m-auto animate-pulse" />
      </div>
      <p className="mt-4 text-base font-semibold text-gray-300 tracking-wide">
        {mensagem}
      </p>
      <span className="sr-only">Carregando conteúdo</span>
    </div>
  );
}
