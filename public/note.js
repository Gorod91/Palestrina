// Note di rilascio (Impostazioni → Note di rilascio): le modifiche versione per versione, dalla più recente.
// Una versione con `news` resta nascosta finché quella novità non è rilasciata (state.news, NEWS in Code.gs);
// una riga con `feature` finché la funzione non è attiva per tutti (state.features), così niente spoiler.
// Solo cose che vedono tutti: niente admin, prova, debug né ritocchi fatti senza annunci.

const VERSIONS = [
  {
    v: '2.4.1',
    date: '4 dicembre 2026',
    items: [
      'Allenamento: il riquadro Progressi nella pagina dell\'esercizio mostra insieme la crescita del peso e del volume, ognuna con la sua linea',
      'Il grafico dei progressi si apre sul volume; il peso resta a un tocco',
      'Allenamento: il nuovo ordine degli esercizi di una scheda vale subito anche se la scheda era già stata aperta in giornata',
    ],
  },
  {
    v: '2.4',
    date: '30 novembre 2026',
    news: '2026-12',
    items: [
      'Penalità più semplici da dicembre: restano Bidone e Cambio all\'ultimo; tolte Ritardo, Check-in senza avvisare e Settimana a vuoto',
      'Settimane di fila: la serie riparte ogni mese',
      'Tolte le medaglie Mattiniero e Mai saltato',
    ],
  },
  {
    v: '2.3.4',
    date: '28 novembre 2026',
    items: [
      'Allenamento: alternative per gli esercizi della scheda, da usare se la macchina è occupata. Si scelgono sotto il nome dell\'esercizio e restano nella scheda; l\'esercizio fatto al suo posto ha i suoi progressi e la scheda lo conta come fatto',
      'Impostazioni: «Esci» chiede conferma prima di uscire dall\'app',
      'Scuotendo il telefono, per esempio per fermare il timer, non compare più «Annulla inserimento» dopo aver scritto un valore',
    ],
  },
  {
    v: '2.3.3',
    date: '23 novembre 2026',
    items: [
      'Sfide: il proprio record non compare mentre si scrive il risultato, ma solo dopo l\'invio',
    ],
  },
  {
    v: '2.3.2',
    date: '22 novembre 2026',
    items: [
      'Sudometro più preciso: oltre ai riflessi conta il rossore del viso, e i punteggi usano tutta la scala da 0 a 100',
    ],
  },
  {
    v: '2.3.1',
    date: '9 – 10 novembre 2026',
    items: [
      'Grafica più rifinita: fogli che salgono dal basso, anelli che si riempiono all\'apertura, passaggio morbido tra le pagine',
      'Allenamento: nuovo tasto per tornare indietro, con la freccia in un cerchio e il nome della pagina',
      'Classifica più pulita: righe senza medaglie più basse e riga del Re dentro la card',
      'Avatar in alto solo in Home, testi di spiegazione più brevi, frecce sulle righe che aprono qualcosa e barra in basso più leggera',
      'Effetto al tocco su tutti i tasti: si schiacciano e rimbalzano, le righe si illuminano, le icone in basso saltano, gli interruttori si allungano',
      'Animazioni anche per i fogli dell\'Allenamento, gli avvisi in basso, il timer a tutto schermo, il circuito, le foto e il dettaglio dei punti',
      'Tutti i fogli sfocano lo sfondo e, chiudendoli (tocco fuori, × o trascinamento), scendono invece di sparire di colpo',
      'Selettori Settimana / Mese e Peso / Volume: la selezione scorre da un\'opzione all\'altra',
      'Filtri a pillole dell\'Allenamento (schede, gruppi muscolari, periodo): anche qui la selezione scorre',
      'Testi più uniformi: meno misure di carattere diverse in tutta l\'app',
      'Foto del Sudometro: si aprono ingrandendosi dalla miniatura e, chiudendole, ci tornano dentro',
      'Effetto elastico anche sulle pagine corte, che non hanno bisogno di scorrere',
      'Chat: aprendo la tastiera si vede l\'ultimo messaggio; la settimana del sondaggio riparte compatta a ogni apertura dell\'app',
      'Allenamento: nota dell\'esercizio sempre a vista sotto il nome, con la matita: un tocco per scriverla o cambiarla (vale per quella scheda)',
    ],
  },
  {
    v: '2.3',
    date: '5 – 8 novembre 2026',
    items: [
      'Home: "In palestra adesso", con le facce di chi ha fatto check-in nelle ultime 2 ore e l\'orario entro cui andare per il bonus amici',
      'Facce ritagliate in automatico, senza sfondo, dall\'ultimo Sudometro (o dalla foto di riferimento)',
      'Chat: evento "Sorpasso!" quando qualcuno supera un altro in classifica; la notifica non dice chi',
      'Chat: reazioni alle foto del Sudometro, tenendo premuta la foto o con il tasto +; il tocco la ingrandisce come prima',
      'Chat: nel sondaggio, i nomi di chi non ha ancora risposto al posto del numero',
      'Classifica: tasto del mese accanto al titolo, con il calendario dei mesi (giorni più rossi quando più persone sono andate in palestra)',
      'Mesi passati in Classifica: classifica finale con medaglie, presenze e Sudometro del mese scelto',
      'Albo d\'oro rifatto: le corone vinte da ognuno, con i mesi vinti da toccare, e i record (punti, presenze e Sudometro in un solo mese) nella riga di chi li detiene',
      { feature: 'sfide', text: 'Sfide: si aprono con check-in a meno di 3 ore l\'uno dall\'altro (prima un\'ora) e ci si unisce entro 3 ore dall\'apertura' },
      'Allenamento: tasto "Termina qui la scheda" in fondo all\'esercizio, per chiudere la scheda anche senza tutti gli esercizi (restano salvati solo quelli fatti; rientrando si riprende)',
    ],
  },
  {
    v: '2.2',
    date: '2 novembre 2026',
    items: [
      'Schermo sempre acceso mentre c\'è un timer: recupero, esercizi a tempo, circuito guidato e timer addominali',
      'Medaglie in 3D: animazione quando se ne vince una, da girare, lanciare e ingrandire; chiusa, vola nella Classifica',
      'Classifica: medaglie accanto ai nomi, da toccare per vederle in 3D',
      'Corona del Re in 3D: in Classifica la riga del Re è in oro e toccando la corona si apre l\'incoronazione; anche nella slide del Re di fine mese',
      'Pomodoro del mese a chi fa per primo il Sudometro più alto; passa solo a chi lo supera, e a chi lo perde arriva un avviso',
      'Divano d\'oro settimanale anche come medaglia',
      { feature: 'sfide', text: 'Nuova medaglia Gladiatore (5 punti): a chi vince più sfide nel mese, almeno 3; passa solo a chi lo supera' },
      'Notifiche senza spoiler per medaglie, fine delle sfide e premiazioni',
      'Corona del Re del mese accanto al nome anche in chat (domande, check-in, Sudometro, sfide, premiazioni), nella settimana del sondaggio, nelle schede degli altri e nell\'elenco dei Sudometri',
      'Progressi dell\'esercizio: al posto della data, il tempo trascorso (es. "in 13 giorni", "in 2 settimane")',
    ],
  },
  {
    v: '2.1',
    date: '1 novembre 2026',
    items: [
      'Timer addominali: ritorno ad Allenamento trascinando dal bordo sinistro, come nelle altre pagine',
      'Plank laterale da entrambi i lati: il timer conta il lato sinistro, 5 secondi per girarsi e il lato destro; il tempo segnato è per lato',
      'Circuito guidato: per gli esercizi a ripetizioni compare quello che indica la scheda (es. "per gamba")',
    ],
  },
  {
    v: '2.0',
    date: '31 ottobre 2026',
    news: '2026-11',
    items: [
      'Nuova sezione Allenamento al posto del Timer: schede personali, chili e ripetizioni per ogni serie, recupero e risultati della volta precedente',
      'Creazione di nuove schede e copia di quelle degli altri',
      'Grafici dei progressi per ogni esercizio',
      'Pagina Esercizi: un unico elenco comune a tutti, con aggiunta, modifica ed eliminazione degli esercizi (le serie già fatte restano)',
      'Pesi sotto lo zero per gli esercizi assistiti: i chili di aiuto (contrappeso, elastico) si segnano col meno',
      'Bonus Apripista: 3 punti a chi chiede per primo "chi va in palestra?" e quel giorno fa check-in',
      { feature: 'sfide', text: 'Sfide tra chi è in palestra insieme: 5 punti a chi vince, 2 a chi partecipa' },
      'Obiettivo settimanale scelto da ognuno per il mese, da 1 a 5 presenze: richiesto all\'apertura dell\'app e valido fino a fine mese',
      'Presentazione di fine mese: medaglie e Divano d\'oro, classifica completa del mese con la cronaca, poi l\'incoronazione del Re',
    ],
  },
  {
    v: '1.6',
    date: '31 ottobre 2026',
    items: [
      'Penalità: una risposta cambiata da "Ci sono" a "No" poteva restare "Ci sono" nel calcolo e dare "Bidone" invece di "Cambio all\'ultimo"',
    ],
  },
  {
    v: '1.5',
    date: '23 – 27 ottobre 2026',
    items: [
      'Classifica a punti: ogni voce del dettaglio si apre e mostra i giorni in cui sono arrivati punti e penalità, con il motivo',
      'Sudometro: senza rete il selfie resta sul telefono e viene inviato da solo appena torna la connessione, entro un\'ora dallo scatto',
      'Sudometro: conferma del selfie dopo lo scatto, con le opzioni "Usa questa" e "Rifai"',
      'Sudometro: punteggio mostrato con l\'animazione del termometro',
      'Timer: arresto dell\'allarme muovendo il telefono, attivabile dalle Impostazioni',
      'Chiusura di Punti e medaglie trascinando il foglio verso il basso',
      'Chat: nome dell\'autore di nuovo visibile su ogni messaggio',
    ],
  },
  {
    v: '1.4',
    date: '19 – 22 ottobre 2026',
    items: [
      'Chat, sondaggio e check-in aggiornati in tempo reale',
      'Nuova icona dell\'app e opzione "Apri in Safari" per reinstallarla senza ripetere l\'accesso',
      'Classifica delle presenze e galleria del Sudometro con vista Settimana / Mese',
      'Annullamento del check-in immediato; messaggi di errore in rosso',
      'Istruzioni del check-in automatico più compatte nelle Impostazioni',
      'Rimossa la data in cima alle pagine',
    ],
  },
  {
    v: '1.3',
    date: '15 – 18 ottobre 2026',
    items: [
      'Sudometro 2.0: riflessi del sudore misurati zona per zona',
      'Ogni foto del Sudometro affiancata alla foto di riferimento dello stesso giorno',
      'Foto di riferimento consultabile nelle Impostazioni',
      'Chat: tastiera aperta dopo l\'invio, chiusura trascinando verso il basso, sondaggio nascosto durante la scrittura',
      'Chat: corretto il caricamento che a volte non terminava',
      'Timer: corretto il ritorno a 30 secondi del tempo scelto',
    ],
  },
  {
    v: '1.2',
    date: '13 – 14 ottobre 2026',
    items: [
      'Nuova scheda Home',
      'Domande per i giorni successivi, con un indicatore per le risposte mancanti',
      'Penalità nei punti del mese: bidone, cambio all\'ultimo, ritardo, check-in senza avviso, settimana a vuoto',
      'Check-in automatico con il Wi-Fi della palestra tramite l\'app Comandi',
      'Conferma prima del check-in manuale',
      'Check-in e Sudometro più rapidi',
      'Sudometro: nuovo livello "Lava incandescente" oltre 85',
      'Aggiornamento automatico dell\'app all\'apertura',
    ],
  },
  {
    v: '1.1',
    date: '12 ottobre 2026',
    items: [
      'Chat del gruppo con la domanda "chi va in palestra oggi?", orario e programma dei 7 giorni successivi',
      'Punti del mese, medaglie e Re del mese, con corona e albo d\'oro',
      'Nome visualizzato personalizzabile',
      'Foto da fresco affiancata a quella da sudato',
      'Annullamento del check-in, anche dalla chat',
      'Caricamento delle foto più rapido',
    ],
  },
  {
    v: '1.0',
    date: '11 ottobre 2026',
    items: [
      'Prima versione: check-in, Sudometro con foto di riferimento, classifica con le foto e timer per gli addominali',
    ],
  },
];

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/** HTML delle note visibili con questo stato: solo le novità già rilasciate. */
export function releaseNotesHtml(state) {
  const released = ((state && state.news) || []).map((n) => n.id);
  const features = (state && state.features) || {};
  return VERSIONS.filter((x) => !x.news || released.includes(x.news)).map((x) => {
    const items = x.items
      .filter((it) => typeof it === 'string' || features[it.feature])
      .map((it) => `<li>${esc(typeof it === 'string' ? it : it.text)}</li>`)
      .join('');
    return `<h4>Versione ${esc(x.v)} <span>· ${esc(x.date)}</span></h4><ul class="notes">${items}</ul>`;
  }).join('');
}
