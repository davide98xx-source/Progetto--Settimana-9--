# Netflix Clone - Progetto Settimana 9

Web app in **React** che riproduce l'interfaccia di Netflix. Permette di sfogliare gallerie di serie TV e film, cercare un titolo, salvare i preferiti, scrivere recensioni e scoprire su quali piattaforme di streaming è disponibile un titolo in Italia.

I dati dei titoli arrivano dall'API **OMDb**, la disponibilità in streaming dall'API **Streaming Availability** (RapidAPI). Preferiti, recensioni e risultati delle API vengono salvati nel `localStorage` del browser.

---

## Funzionalità

### Header
- Logo Netflix, menu di navigazione, campo di ricerca, **KIDS** e icone di notifiche e utente.
- **TV Show**, **Movie** e **My List** sono selezionabili: la voce attiva diventa bianca e cambia il contenuto della pagina.
- **Home**, **Recently Added**, **KIDS**, il logo e le due icone sono cliccabili (cursore e effetto al passaggio del mouse) ma per ora non eseguono nessuna azione.

### Ricerca
- Si scrive nel campo dell'header e si preme **Invio**.
- Appare una galleria "Risultati per ..." sopra le altre, con serie TV se è attiva la sezione TV Show e con film se è attiva la sezione Movie.
- Premendo Invio con il campo vuoto i risultati vengono rimossi.
- I titoli senza locandina vengono scartati e OMDb restituisce al massimo 10 risultati per ricerca.

### Titolo della sezione
- Sotto l'header compare un titolo con il nome della sezione selezionata (TV Show, Movie o My List).
- A destra del titolo ci sono un menu a tendina dei generi (Generi, Comedy, Drama, Thrillers) e due icone a griglia: per ora sono solo grafica.

### Gallerie
- **TV Show**: gallerie Marvel, Star Wars e Batman (serie TV).
- **Movie**: gallerie Harry Potter, Avengers e Jurassic (film).
- Ogni titolo è mostrato come una card con la locandina, che si ingrandisce leggermente al passaggio del mouse.
- Le gallerie vengono richieste a OMDb la prima volta e poi lette dal `localStorage`, così non si ripetono le chiamate all'API.

### Preferiti e My List
- L'icona a forma di **cuore** sotto ogni card aggiunge il titolo ai preferiti; cliccando di nuovo viene rimosso.
- Il cuore è pieno per i titoli già salvati, in qualsiasi galleria compaiano.
- La sezione **My List** mostra tutti i preferiti, film e serie insieme. Se la lista è vuota compare un messaggio.

### Recensioni
- Cliccando su una **card** si apre la modale **Recensioni**, con il titolo del film o della serie sotto l'intestazione.
- Elenca le recensioni già scritte, ciascuna con voto e testo e un pulsante **Elimina**.
- Per aggiungerne una si sceglie un voto da 1 a 5 (una sola checkbox selezionabile alla volta), si scrive il testo e si preme **Invia**. Servono sia il voto sia il testo.
- Le recensioni sono salvate per ogni titolo e restano anche dopo aver ricaricato la pagina.

### Dove guardarlo
- Il pulsante **Guarda** sotto ogni card apre la modale **Dove guardarlo**.
- Mostra le piattaforme di streaming su cui il titolo è disponibile in **Italia**, con un link che apre il servizio in una nuova scheda e il tipo di offerta (abbonamento, noleggio, acquisto, gratis, add-on).
- Se il titolo non è disponibile o i dati non si caricano viene mostrato un messaggio.
- Per non consumare le richieste dell'API, il risultato di ogni titolo viene salvato nel `localStorage`.

### Footer
- Griglia di 4 colonne con le voci del footer di Netflix (Audio and Subtitles, Help Center, Privacy, Contact us e altre), più il pulsante **Service Code**.
- Le voci sono cliccabili ma per ora non fanno nulla.

### Layout responsive
I breakpoint seguono quelli di Bootstrap. A schermo pieno (da 1200px in su) le gallerie scorrono in orizzontale.

| Larghezza | Card per riga | Header |
|---|---|---|
| lg (992px - 1199px) | 5 | su una riga |
| md (768px - 991px) | 4 | le voci vanno a capo se non ci stanno |
| xs e sm (sotto i 768px) | 2 | 2 voci per riga |

Il footer passa da 4 a 2 colonne sotto i 600px.

---

## Tecnologie

- [React](https://react.dev) 19
- [Vite](https://vite.dev)
- [Bootstrap](https://getbootstrap.com) 5 (CSS e breakpoint)
- [react-icons](https://react-icons.github.io/react-icons/)
- [OMDb API](https://www.omdbapi.com) per i dati di film e serie
- [Streaming Availability API](https://rapidapi.com) (Movie of the Night, tramite RapidAPI) con la libreria `streaming-availability`

---

## Struttura del progetto

```
src/
  App.jsx                    gestione sezioni, ricerca e preferiti
  main.jsx
  index.css                  stili globali, titolo della sezione e menu generi
  assets/
    netflix-logo.png
  components/
    NetflixHeader.jsx/.css   header con navigazione e ricerca
    Gallery.jsx/.css         gallerie di card, preferiti e pulsanti
    CommentsModal.jsx/.css   modale delle recensioni
    StreamingModal.jsx       modale "Dove guardarlo"
    Footer.jsx/.css          footer
```

---

## Avvio del progetto

1. Installa le dipendenze:

   ```bash
   npm install
   ```

2. Crea nella cartella principale (accanto a `package.json`) un file `.env` con le due key:

   ```
   VITE_OMDB_KEY=la-tua-key-omdb
   VITE_RAPID_API_KEY=la-tua-key-rapidapi
   ```

   - La key di OMDb si richiede gratuitamente su [omdbapi.com](https://www.omdbapi.com/apikey.aspx).
   - La key di RapidAPI si ottiene creando un account su [rapidapi.com](https://rapidapi.com) e iscrivendosi al piano gratuito dell'API "Streaming Availability" di Movie of the Night.
   - Il file `.env` è escluso da git tramite `.gitignore`: non va caricato su GitHub.

3. Avvia il server di sviluppo:

   ```bash
   npm run dev
   ```

   Dopo ogni modifica al file `.env` il server va fermato e riavviato.

Altri comandi:

```bash
npm run build     # crea la versione di produzione
npm run preview   # mostra in anteprima la versione di produzione
npm run lint      # controllo del codice con oxlint
```

---

## Dati salvati nel browser (localStorage)

| Chiave | Contenuto |
|---|---|
| `favorites` | titoli aggiunti ai preferiti |
| `gallery_<tipo>_<ricerca>` | risultati OMDb di ogni galleria o ricerca |
| `comments_<imdbID>` | recensioni di un titolo |
| `streaming_it_<imdbID>` | piattaforme di streaming di un titolo in Italia |

Per forzare un nuovo caricamento dei dati si può cancellare la chiave corrispondente dagli strumenti sviluppatore (*Application, Local Storage*).

---

## Funzionalità non ancora attive

- Home, Recently Added, KIDS, notifiche, utente e logo non eseguono nessuna azione.
- Il menu dei generi e le icone a griglia non filtrano né cambiano la vista.
- La ricerca non agisce nella sezione My List.
- Le voci del footer e il pulsante Service Code non eseguono nessuna azione.
