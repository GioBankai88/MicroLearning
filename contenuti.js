(function () {
var T = [["pm", "Project management"], ["lead", "Leadership"], ["fin", "Finanza e mercati"], ["prod", "Produttività"]];
var SRC = "Sintesi di Claude da conoscenza generale";
var C = [
["pm", "pm-wbs", "Pianificare con la WBS", "Spezzare un progetto in pezzi stimabili", [
["La WBS divide il lavoro, non il tempo", "La Work Breakdown Structure scompone l’ambito del progetto in deliverable sempre più piccoli, fino a pacchetti di lavoro assegnabili. Descrive cosa va prodotto, non quando: le date arrivano dopo.", "Elenca i deliverable con dei nomi prima di pensare al calendario."],
["La regola del 100%", "Una WBS deve includere tutto il lavoro previsto dall’ambito e nient’altro. Ogni livello inferiore deve sommarsi esattamente a quello sopra: ciò che manca nella WBS manca anche nel budget.", "Controlla che i figli di ogni voce coprano tutto il padre, senza avanzi."],
["Quando smettere di scomporre", "Scomponi finché un pacchetto è stimabile, assegnabile a una persona o a un team e verificabile alla consegna. In pratica i pacchetti durano da pochi giorni a un paio di settimane.", "Se non sai stimarlo o dire chi lo fa, scomponilo ancora."],
["Stimare dal basso verso l’alto", "Stimare i pacchetti piccoli e sommarli è di solito più affidabile di un’unica stima sull’intero progetto: ogni stima è più concreta e gli errori in parte si compensano. Serve comunque una riserva per i rischi.", "Somma le stime dei pacchetti e aggiungi una riserva dichiarata, non nascosta."]]],
["pm", "pm-rischi", "Gestire i rischi", "Dalla lista dei dubbi a un piano", [
["Un rischio non è un problema", "Un rischio è un evento incerto che, se accade, influisce sugli obiettivi. Un problema è già accaduto. Tenerli separati evita di trattare come urgente ciò che si può ancora prevenire.", "Scrivi ogni rischio come causa e conseguenza: se accade X, allora Y."],
["Probabilità per impatto", "La matrice probabilità-impatto assegna a ogni rischio un punteggio per ordinarli. Serve a decidere dove concentrare l’attenzione, non a prevedere il futuro: pochi rischi alti meritano più tempo di molti bassi.", "Dedica la revisione settimanale ai cinque rischi in cima alla lista."],
["Le quattro risposte", "Davanti a un rischio negativo puoi evitarlo, ridurlo, trasferirlo (con un’assicurazione o un contratto) oppure accettarlo consapevolmente. Scegliere esplicitamente è meglio che subire.", "Per ogni rischio alto scrivi quale risposta scegli e chi se ne occupa."],
["Un responsabile per ogni rischio", "Un rischio senza responsabile non viene monitorato. Chi lo segue controlla i segnali di allarme e decide quando far partire il piano di risposta, anche se non esegue lui le azioni.", "Associa a ogni rischio un nome e un segnale che avverte che sta per accadere."]]],
["lead", "lead-delega", "Delegare bene", "Dare responsabilità senza perdere il controllo", [
["Delegare è affidare un risultato", "Delegare non vuol dire passare un elenco di attività, ma affidare un risultato atteso insieme all’autorità per ottenerlo. Se dici solo cosa fare, la persona esegue; se spieghi perché, decide.", "Descrivi il risultato e il perché, lascia a loro il come."],
["Definisci cosa significa fatto", "Molte deleghe falliscono per aspettative non dette. Prima che il lavoro cominci concorda criteri di successo, scadenza, livello di qualità e quando vuoi essere aggiornato.", "Chiudi ogni delega con una domanda: come capiremo che è fatto bene?"],
["Il livello di autonomia", "Puoi chiedere di consultarti prima di agire, di agire e informarti subito, oppure di agire e riferire a lavoro concluso. Dichiarare il livello evita sia il controllo eccessivo sia le sorprese.", "Per ogni compito dì chiaramente quale livello di autonomia concedi."],
["Controlla i punti, non il percorso", "Fissa pochi punti di verifica sul risultato invece di sorvegliare ogni passo. La persona impara a gestire il lavoro e tu risparmi tempo; intervieni solo se i punti concordati saltano.", "Metti in calendario due verifiche nel momento stesso in cui deleghi."]]],
["lead", "lead-feedback", "Dare feedback", "Dire le cose difficili in modo utile", [
["Comportamento, non carattere", "Un feedback efficace descrive ciò che la persona ha fatto, non com’è. «Hai consegnato il report dopo la scadenza» si può correggere; «sei disorganizzato» spinge alla difesa.", "Parti da un fatto osservabile ed evita aggettivi sulla persona."],
["Fatto, effetto, richiesta", "Una struttura semplice: il fatto concreto, l’effetto che ha avuto, ciò che chiedi la prossima volta. Poi lascia spazio alla risposta: potresti scoprire un elemento che non conoscevi.", "Prepara tre frasi, una per parte, prima della conversazione."],
["Presto e in privato", "Il feedback correttivo funziona meglio vicino all’episodio, quando i dettagli sono freschi, e lontano dagli altri. Rimandare di settimane lo rende più pesante e meno preciso.", "Se qualcosa ti disturba da tre giorni, è il momento di parlarne."],
["Anche il positivo deve essere preciso", "Un «bel lavoro» generico non dice cosa ripetere. Un riconoscimento che indica l’azione e il suo effetto aiuta la persona a rifarla e mostra che hai guardato davvero.", "Oggi riconosci una cosa precisa fatta da qualcuno del tuo team."]]],
["fin", "fin-interesse", "Interesse composto", "Perché il tempo conta più dell’importo", [
["Interessi sugli interessi", "Con l’interesse composto gli interessi maturati si sommano al capitale e producono a loro volta interessi. La crescita è esponenziale, non lineare, e la differenza si vede soprattutto dopo molti anni.", "Più a lungo resta investito il capitale, più pesa l’effetto composto."],
["La regola del 72", "Dividendo 72 per il tasso annuo in percentuale ottieni una stima degli anni necessari a raddoppiare il capitale: al 6% servono circa 12 anni. È un’approssimazione, accettabile per tassi tra il 4% e il 12%.", "Usala per stimare a mente in quanti anni un rendimento raddoppia il capitale."],
["Vale anche contro di te", "Lo stesso meccanismo agisce sui debiti: gli interessi non pagati si aggiungono al debito e maturano a loro volta interessi. Per questo, di solito, conviene estinguere prima i debiti con il tasso più alto.", "Confronta il tasso dei tuoi debiti con il rendimento che ti aspetti dai risparmi."],
["Costi e inflazione", "Commissioni annue e inflazione riducono il rendimento reale. Un rendimento nominale del 5% con inflazione al 2% vale circa il 3% in potere d’acquisto. Piccole differenze di costo, accumulate negli anni, pesano molto.", "Valuta sempre il rendimento al netto di costi e inflazione."]]],
["fin", "fin-mercati", "Come funziona un mercato", "Domanda, offerta e cosa succede dopo l’ordine", [
["Il prezzo nasce dall’incontro", "In un mercato il prezzo di un titolo si forma dall’incontro tra chi vuole comprare e chi vuole vendere. Se prevalgono gli acquirenti il prezzo tende a salire, se prevalgono i venditori tende a scendere.", "Il prezzo riassume molte opinioni: non è un giudizio definitivo sul valore."],
["Cos’è la liquidità", "Un mercato è liquido quando puoi comprare o vendere in fretta senza spostare molto il prezzo. Una differenza ridotta tra prezzo di acquisto e di vendita è un segnale di buona liquidità.", "Prima di investire controlla quanto è facile rivendere."],
["Dopo la negoziazione c’è il post-trade", "Quando un acquisto e una vendita sono concordati vanno completati: la compensazione (clearing) e il regolamento (settlement), cioè lo scambio effettivo di titoli e denaro. Se ne occupano controparti centrali e depositari centrali.", "Ricorda la sequenza: negoziazione, compensazione, regolamento."],
["Diversificare riduce un rischio", "Distribuire il capitale su attività non perfettamente correlate riduce il rischio specifico di un singolo titolo, ma non elimina il rischio generale di mercato. Per questo i fondi investono in molti titoli.", "Evita di concentrare gran parte dei risparmi in un solo titolo o settore."]]],
["prod", "prod-focus", "Lavoro profondo", "Concentrarsi in mezzo alle notifiche", [
["Il costo di cambiare attività", "Passare da un compito all’altro ha un costo: una parte dell’attenzione resta sul compito precedente e serve tempo per rientrare in quello nuovo. Le interruzioni frequenti peggiorano la qualità e allungano i tempi.", "Lavora su una cosa alla volta, per blocchi definiti."],
["Blocchi protetti in calendario", "Riserva blocchi di 60-90 minuti per il lavoro che richiede concentrazione e trattali come appuntamenti. Se non li pianifichi, li occupano riunioni e richieste altrui.", "Fissa per domani un blocco di 90 minuti sul compito più importante."],
["Togli attrito alle distrazioni", "L’ambiente aiuta più della forza di volontà. Silenzia le notifiche, chiudi le schede inutili e tieni il telefono fuori dalla vista: ogni passaggio in più per distrarti ti aiuta a restare sul compito.", "Prima di iniziare un blocco, metti il telefono fuori dalla vista."],
["Chiudi con una nota di ripartenza", "A fine sessione scrivi in due righe a che punto sei e qual è il prossimo passo. Alla ripresa riparti subito senza ricostruire il contesto, e la mente lascia andare il compito.", "Termina ogni sessione scrivendo il prossimo passo concreto."]]],
["prod", "prod-priorita", "Priorità", "Decidere cosa non fare", [
["Urgente non vuol dire importante", "La matrice di Eisenhower distingue ciò che è urgente da ciò che è importante. Le attività importanti ma non urgenti, come pianificare o imparare, sono quelle che si rimandano di più e danno più risultati.", "Riserva ogni settimana del tempo al lavoro importante ma non urgente."],
["Poche cose, scelte la sera prima", "Scegliere la sera prima da una a tre priorità per il giorno dopo riduce il tempo perso a decidere al mattino. Un elenco lungo nasconde ciò che conta; uno corto costringe a scegliere.", "Stasera scrivi le tre cose che renderebbero riuscita la giornata di domani."],
["Dire sì ha un costo", "Ogni impegno accettato toglie tempo a qualcos’altro. Prima di dire sì chiediti cosa non farai di conseguenza. Rispondere «ci penso e ti dico entro domani» evita decisioni prese per semplice cortesia.", "Prima di accettare chiediti: a cosa devo rinunciare per farlo?"],
["La revisione settimanale", "Dedicare venti-trenta minuti a settimana a rivedere impegni, scadenze e risultati permette di correggere la rotta in tempo. Libera anche la mente dai promemoria sparsi.", "Metti in calendario una revisione fissa a fine settimana."]]]
];
window.LIB = {
  themes: T.map(function (t) { return { id: t[0], name: t[1] }; }),
  courses: C.map(function (c) {
    var tn = T.filter(function (t) { return t[0] == c[0]; })[0][1];
    return { theme: c[0], id: c[1], title: c[2], desc: c[3], cards: c[4].map(function (k, i) {
      return { id: c[1] + "-" + (i + 1), headline: k[0], body: k[1], takeaway: k[2], topic: tn, course: c[1], source_title: SRC, reading_time_sec: 40 };
    }) };
  })
};
})();
