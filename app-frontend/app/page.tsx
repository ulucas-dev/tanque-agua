import Tank from "./components/tanque";

export default function Home() {
  return (
    <main>
      <header>
        <h1>AquaSense</h1>
        <p className="ligacao on">Dispositivo ligado</p>
      </header>

      <section>
        <Tank situacao="naoCheio" />
        <h2>Não cheio</h2>
        <p>A água não chegou ao sensor.</p>
      </section>

      <dl className="detalhes">
        <div>
          <dt>Sensor</dt>
          <dd>No topo do tanque</dd>
        </div>
        <div>
          <dt>Dispositivo</dt>
          <dd>ESP32 por Wi-Fi</dd>
        </div>
        <div>
          <dt>Última leitura</dt>
          <dd>Sem registo</dd>
        </div>
        <div>
          <dt>Aviso</dt>
          <dd>Quando o tanque encher</dd>
        </div>
      </dl>

      <footer>
        <button type="button">Ver estado</button>
      </footer>
    </main>
  );
}
