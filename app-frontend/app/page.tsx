export default function Home() {
  
  const estado = false;

  return (
    
    <main> 

      <h1>Dispositivo Ligado</h1>

      <div id="box">

        <h1 id="titulo">AquaSense</h1>

        <p id="paragrafo">{estado ? "Cheio" : "Vazio"}</p>

      </div>

    </main>

  );
}
