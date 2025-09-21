import { Button } from "./components/ui/button";
import "./index.css";

export function App() {
  return (
    <main className="flex flex-col justify-center items-center h-screen">
      <h1 className="scroll-m-20 text-center text-4xl font-extrabold tracking-tight text-balance">
        Abaixo assinado
      </h1>
      <p className="text-muted-foreground text-xl max-w-1/3 text-center">
       Abaixo-assinado é um tipo de solicitação coletiva feita em um documento para pedir algo de interesse comum a uma autoridade ou para manifestar apoio a alguém ou demonstrar queixa ou protesto coletivo.
      </p>
      <Button className="cursor-pointer mt-6">
        Assinar com ServiceB
      </Button>
    </main>
  );
}

export default App;
