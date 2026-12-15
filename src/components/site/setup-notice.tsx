import { invalidEnvNames } from '@/lib/env';

export function SetupNotice() {
  const faltando = invalidEnvNames();
  return (
    <main id="conteudo" className="mx-auto flex min-h-dvh max-w-lg flex-col justify-center gap-4 px-6 text-center">
      <p className="eyebrow">Configuração pendente</p>
      <h1 className="display text-3xl">Quase lá</h1>
      <p className="text-cocoa">
        As variáveis de ambiente do Supabase ainda não foram configuradas. Copie o arquivo{' '}
        <code className="rounded bg-porcelain px-1">.env.example</code> para{' '}
        <code className="rounded bg-porcelain px-1">.env.local</code> e preencha os valores (veja o README).
      </p>
      {faltando.length > 0 && (
        <p className="text-sm text-cocoa">
          Ausentes ou inválidas: <code className="rounded bg-porcelain px-1">{faltando.join(', ')}</code>
        </p>
      )}
    </main>
  );
}
