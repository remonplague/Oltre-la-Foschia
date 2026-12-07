# Oltre la Foschia

Skin e script del forum **Oltre la Foschia** (oltrelafoschia.forumfree.it), un GDR play by forum
ispirato al mondo di Percy Jackson e gli dei dell'Olimpo, con storia e personaggi originali.
Il Campo Mezzosangue, le venti Case, il mondo dei mortali e cio' che la Foschia nasconde.

Il motore (barra in alto, pannelli, discussioni, schede, calendario, Tocca a te) deriva da quello di
Tre Cieli; identita' grafica, homepage e funzioni del mito sono nuove.

## File

| File | Cosa contiene | Dove viene caricato |
|---|---|---|
| `olf-boot.js` | Avvio: dati salvati, tema Artemide/Apollo, ingresso riservato agli utenti registrati | Riquadro "in cima", per primo |
| `olf.css` | Tutta la grafica del forum (notte e giorno), homepage compresa | Riquadro "in cima" |
| `olf.js` | Tutti gli script (vedi sotto) | Riquadro "in cima" |
| `forumfree/` | Il codice da incollare nei riquadri di ForumFree e in "Colori e stili" | — |

`forumfree/colori-e-stili.css` e' una base di emergenza: vale solo se i file di GitHub
non arrivano e nelle pagine di errore (il Labirinto), dove ForumFree non carica i riquadri HTML.

## Cosa fanno gli script

- **La Foschia**: nebbia che scorre sullo sfondo; sulle foto delle sezioni la Foschia copre i
  colori e mostra come i mortali vedono il luogo, al passaggio si dirada e rivela la verita'.
- **Homepage**: il benvenuto al tramonto tra i pini, il Campo in cifre su contatori LCD, gli
  ultimi arrivi in polaroid, il Messaggio Iride (tagboard e ultime attivita'), le notizie
  dalla Casa Grande; l'**Omega delle Case**, le venti Case attorno al focolare con il numero
  di semidei riconosciuti per ognuna; il test **Chi e' il tuo genitore divino?**
- **Le Doti**: Forza, Agilita', Ingegno, Fascino, Sangue divino e Foschia (da 1 a 5) piu' Eta',
  Livello, Estati al Campo e Dracme, scritte nella scheda (`Forza: 4`) e sempre in vista sotto
  il ritratto nei post di gioco.
- **Il riconoscimento**: ogni personaggio ha il simbolo del genitore divino (fulmine, tridente,
  civetta...) sul ritratto; al passaggio il simbolo si accende sopra la testa.
- **Barra in alto, pannello del personaggio, scorciatoie, ricerca (Ctrl K), Tocca a te,
  calendario delle giocate, discussioni con la scheda accanto ai post, profilo, lista utenti,
  Messenger**: dal motore di Tre Cieli, con la grafica di Oltre la Foschia.
- **Schede**: i campi letti sono Nome, Ritratto, Genitore divino, Casa, Specie, Luogo di nascita,
  Eta', Arma, Poteri, Difetto fatale, Citazione, Volto, Interpretato da; le parti Aspetto,
  Carattere, Storia, Moodboard, Legami.

Le Case stanno in `olf.js`, nel blocco `VILL` (nome, numero, colore, simbolo); le sezioni in
`WG_CONFIG.sections` (colore, foto, citazione, come le vedono i mortali).

## Aggiornare

I file arrivano al forum tramite jsDelivr con il codice di un commit fisso (per esempio
`@1a2b3c...` nell'indirizzo). Una modifica qui diventa visibile sul forum solo quando si
scrive il codice del nuovo commit nel riquadro "in cima" di ForumFree (tre volte).

## Regole

- Solo codice: niente immagini o file pesanti in questo progetto.
- Niente password, chiavi o dati privati: il progetto e' pubblico.
- Le pubblicita' e i crediti di ForumFree non vengono toccati.
- Grafiche originali: i forum di riferimento sono solo ispirazione.
- Foto da Unsplash (licenza Unsplash), caricate dal loro sito.

## Versioni

- **v1**: prima versione. Notte (Artemide) in nero mare con arancio del Campo, bronzo celeste e
  fuoco greco; giorno (Apollo) in marmo chiaro. Titoli in Cinzel, testo in Jost e Literata.
  Gruppi di sezioni sotto un frontone di tempio, ritratti con frontone e simbolo del
  riconoscimento, meandro greco, homepage con Foschia interattiva, Oracolo, Omega delle Case
  e test del genitore divino.
- **v4, Linea Omega**: interfaccia nuova. La metropolitana del mito, 1928: nero caldo,
  ottone, vino, terracotta e smalto crema (giorno: smalto crema e ottone brunito). Caratteri
  Limelight, Big Shoulders Display, Cormorant Garamond e Inter. Homepage a banchina: linee da
  scegliere con quadrante e partenze in tempo reale, treno con i semidei nei finestrini,
  manifesti in banchina, mappa della rete (ogni fermata e' una sezione), Omega delle Case e
  biglietto del test. Gruppi di sezioni come cartelli di linea, ritratti in cornice d'ottone.
  Le Doti: Forza, Agilita', Ingegno, Fascino, Sangue divino e Foschia (da 1 a 5) piu' Eta',
  Livello, Estati al Campo e Dracme, sempre in vista sotto il ritratto nei post di gioco e
  nella scheda.
- **v5, il Teatro di Dioniso**: via la metropolitana. Il Campo lo dirige il dio del teatro: la
  Foschia e' una messa in scena, i semidei stanno dietro le quinte. Barra in alto come un
  proscenio di velluto con frangia d'ottone, insegna al centro, ricerca a forma di biglietto
  e icone che si accendono come lampadine. Homepage: sipario che si apre, occhio di bue che
  svela la scena vera sotto la Foschia, ribalta, avvisi dal palco, programma di sala a tre
  atti (ogni scena e' una sezione), Omega delle Case e biglietto del provino. Gruppi di
  sezioni come atti, insegne con le lampadine.
- **v6, Mito e Y2K**: via il teatro. Percy Jackson come e' davvero: mito, urban fantasy, caldo
  e divertente. Bronzo scuro, oro, terracotta e verde mare, pergamena per schede e post;
  dettagli Y2K: olografico iridescente, bottoni a pillola lucida, contatori LCD, nastro washi,
  polaroid, la finestra del Messaggio Iride. Caratteri Cinzel, Cinzel Decorative, Cormorant
  Garamond, Inter, Caveat e VT323. Meandro greco ai bordi, allori, filigrane d'angolo, icone
  incise a medaglione. Homepage: tramonto tra i pini con l'arco e la statua e l'adesivo del
  Campo, collegamenti rapidi, barra delle sezioni, il Campo in cifre, attivita' al Campo,
  Messaggio Iride (tagboard e ultime attivita'), ultimi arrivi in polaroid, notizie dalla Casa
  Grande e staff, Omega delle Case con la carta rara del test. Gruppi di sezioni con allori,
  schede delle sezioni in pergamena con medaglione e foto seppia.
- **v7, il Fregio**: barra in alto nuova come un fregio di bronzo (ovoli in cima, meandro sotto),
  con lo stendardo arancione del Campo appeso a sinistra, gli strumenti come dracme d'oro che
  crescono e prendono un riflesso arcobaleno, e "Gioca come" con il personaggio scelto. A destra
  le scorciatoie stanno in una colonna ionica (in cima la Home). **Piu' personaggi per account**
  (3 al massimo, `pgLimit` in `WG_CONFIG`): ogni scheda approvata e' un personaggio di chi l'ha
  aperta; nelle sezioni di gioco "Chi scrive?" aggiunge in testa al post il codice `[pg:NUMERO]`
  (il numero della discussione della scheda), che la skin nasconde e usa per mostrare biglietto e
  Doti di quel personaggio, solo se la scheda e' davvero di chi scrive. A sinistra **il Portfolio**:
  i tuoi personaggi, tutti quelli del Campo con ricerca e filtri, e **le Costellazioni** (le schede
  messe in rilievo in Schede approvate). **Schedario** come sezione con quattro sottosezioni e
  l'Omega delle Case accanto; Prestavolti si compone da solo dalle schede. **Messaggio Iride**:
  una finestra arcobaleno da ogni pagina (moneta dell'Iride o Alt+I) con il Falo' (la tagboard come
  chat) e i messaggi privati del Messenger. **Mappe** disegnate a china per il Campo, New York e
  Oltre la Foschia, con segnaposto per sezione e i colori dell'ora di Long Island; nelle sezioni di
  gioco le discussioni sono schede di scena.

Codice di Skylark. Tutti i diritti riservati.
