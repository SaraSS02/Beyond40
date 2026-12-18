
import './App.css'

function App() {
  return (
    <main>
      <section>
        <nav>
          <a href="#percorsi">Menù</a>
          <a href="#contatti">Contatti</a>
        </nav>
        <h1>BEYOND 40</h1>
        <a href="#percorsi">Scopri</a>
      </section>

      <section id="percorsi">
        <p> IL DOCUMENTARIO</p>
        <h2>TRE STORIE.
          <span>UN'UNICA DESTINAZIONE</span>
        </h2>      

        <p>Scegli da dover iniziare </p>  

        <article>
          <h3>THE PLAYERS</h3>
        </article>
        <article>
          <h3>THE PEOPLE BEHIND</h3>
        </article>
        <article>
          <h3>THE ATMOSPHERE</h3>
        </article>

      </section>
      
      <section id="contatti">
        <h2>CONTATTI</h2>
        <p>Per informazioni e richieste di collaborazione</p>
        <a href="mailto:info@beyond40.it">info@beyond40.it</a>
      </section>
    </main>
  )
}

export default App
