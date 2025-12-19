import { Code, Coffee } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-linear-to-b from-green-900 via-green-600 to-red-600 flex items-center justify-center p-6">
      <main className="bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl max-w-3xl w-full p-10 text-center">
        <div className="flex items-center justify-center gap-2 mb-6">
          <Coffee className="size-8 md:size-20 text-gray-800" />
          <h1 className="text-xl md:text-5xl font-extrabold text-gray-800">
            Feliz Natal, Dev!
          </h1>
          <Code className="size-8 md:size-20 text-gray-800" />
        </div>

        <p className="text-md md:text-xl text-gray-600 mb-8">
          Que seu código compile de primeira,
          seus testes passem sem erro
          e seus deploys nunca caiam em produção.
        </p>

        <div className="bg-slate-800 rounded-xl p-6 mb-8 text-left">
          <pre className="text-sm text-green-400 overflow-x-auto">
            {`if (voce === "Dev") {
  sucesso++;
  bugs--;
  café += infinito;
  felicidade = true;
}`}
          </pre>
        </div>

        <footer className="text-sm text-gray-500">
          Feito com ❤️, ☕ e muito JavaScript por <a className="text-blue-500 hover:text-blue-600" href="https://www.linkedin.com/in/lucivandosousa/" target="_blank" rel="noopener noreferrer">Lucivando Sousa</a>
        </footer>
      </main>
    </div>
  );
}
