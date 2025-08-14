# ¡Vamos a España! - App per Imparare lo Spagnolo 🇪🇸

Una web app interattiva e gamificata per imparare lo spagnolo essenziale in 10 lezioni, perfetta per prepararsi a un viaggio in Spagna.

## 🌟 Caratteristiche Principali

### 📚 **10 Lezioni Essenziali**
- **Saluti e Presentazioni** - Impara a presentarti
- **In Hotel** - Check-in e richieste
- **Al Ristorante** - Ordinare e pagare
- **Shopping e Mercati** - Comprare e contrattare
- **Trasporti** - Metro, taxi, treni
- **Direzioni** - Orientarsi in città
- **Emergenze e Salute** - Situazioni critiche
- **Tempo Libero** - Musei e attività
- **Conversazione Base** - Opinioni e famiglia
- **Situazioni Complesse** - Reclami e spiegazioni

### 🎮 **Sistema Gamificato**
- **Punti XP** per ogni lezione completata
- **5 Livelli**: Principiante → Turista → Viaggiatore → Esperto → Maestro
- **8 Badge** da sbloccare con diversi traguardi
- **Streak** per giorni consecutivi di studio
- **Statistiche dettagliate** sui progressi

### 🎯 **Attività Interattive**
- **Vocabolario** con pronuncia audio
- **Frasi in contesto** per situazioni reali
- **Quiz finali** per ogni lezione
- **Feedback immediato** con spiegazioni
- **Sintesi vocale** per la pronuncia spagnola

### 📱 **Design Mobile-First**
- **Responsive** per tutti i dispositivi
- **PWA** installabile come app nativa
- **Funzionamento offline** dopo il primo caricamento
- **Tema spagnolo/mediterraneo** coinvolgente

### 🚨 **Sezione Emergenze**
- Accesso rapido alle **frasi di emergenza**
- **Numeri utili** spagnoli
- **Audio immediato** per situazioni critiche

## 🚀 Come Iniziare

### Installazione Locale
1. Clona o scarica il repository
2. Apri `index.html` in un browser moderno
3. L'app funziona completamente client-side!

### Pubblicazione su GitHub Pages
1. Carica tutti i file nel tuo repository GitHub
2. Vai su Settings → Pages
3. Seleziona "Deploy from a branch" → main
4. L'app sarà disponibile su `https://tuousername.github.io/nomerepository`

## 📁 Struttura del Progetto

```
¡vamos-espana/
├── index.html              # Pagina principale
├── manifest.json           # Manifest PWA
├── sw.js                   # Service Worker
├── css/
│   └── style.css          # Stili principali
├── js/
│   ├── app.js             # Controller principale
│   ├── lessons.js         # Dati delle lezioni
│   └── gamification.js    # Sistema di gamificazione
└── README.md              # Documentazione
```

## 🎨 Tecnologie Utilizzate

- **HTML5** - Struttura semantica
- **CSS3** - Design responsive e animazioni
- **JavaScript ES6+** - Logica dell'applicazione
- **Web Speech API** - Sintesi vocale
- **LocalStorage** - Salvataggio progressi
- **PWA** - App installabile
- **Service Worker** - Funzionamento offline

## 🎯 Metodologia di Apprendimento

### Struttura delle Lezioni (15-20 min)
1. **Introduzione** (2 min) - Contesto e obiettivi
2. **Vocabolario** (5 min) - Parole essenziali con audio
3. **Frasi Utili** (5 min) - Espressioni in contesto
4. **Quiz Finale** (3 min) - Verifica dell'apprendimento

### Sistema di Progressione
- **100 XP** per lezione completata (150 per l'ultima)
- **Badge** per traguardi speciali
- **Streak** per motivare lo studio quotidiano
- **Statistiche** per monitorare i progressi

## 🏆 Badge Disponibili

- 👶 **Primi Passi** - Completa la prima lezione
- 💯 **Perfezionista** - Ottieni 100% in un quiz
- 🔥 **Settimana di Fuoco** - 7 giorni consecutivi
- 🎯 **A Metà Strada** - Completa 5 lezioni
- 🏅 **Completista** - Completa tutte le 10 lezioni
- ⚡ **Velocista** - Completa una lezione in <10 min
- 📚 **Maestro delle Parole** - Impara 50 parole
- ⏰ **Dedicato** - Studia per più di 2 ore totali

## 🌍 Compatibilità

### Browser Supportati
- Chrome/Edge 80+
- Firefox 75+
- Safari 13+
- Opera 67+

### Dispositivi
- **Smartphone** (iOS/Android)
- **Tablet** (iPad/Android)
- **Desktop** (Windows/Mac/Linux)

## 🔧 Personalizzazione

### Modificare le Lezioni
Edita il file `js/lessons.js` per:
- Aggiungere nuovo vocabolario
- Modificare le frasi
- Cambiare le domande del quiz

### Cambiare i Colori
Nel file `css/style.css`, modifica le variabili CSS:
```css
:root {
  --primary-red: #D32F2F;
  --secondary-orange: #FF6B35;
  --accent-yellow: #FFD23F;
  /* ... */
}
```

### Aggiungere Badge
Nel file `js/gamification.js`, aggiungi nuovi badge nell'oggetto `BADGES`.

## 📊 Analytics e Tracking

L'app traccia localmente:
- Tempo di studio per lezione
- Accuratezza nei quiz
- Streak di giorni consecutivi
- Parole apprese
- Badge ottenuti

Tutti i dati sono salvati nel browser dell'utente (LocalStorage).

## 🔒 Privacy

- **Nessun dato** viene inviato a server esterni
- **Tutto funziona offline** dopo il primo caricamento
- **Progressi salvati localmente** nel browser
- **Nessun tracking** o cookie di terze parti

## 🤝 Contribuire

Per migliorare l'app:
1. Aggiungi nuove lezioni o vocabolario
2. Migliora il design o l'UX
3. Ottimizza le performance
4. Correggi bug o traduzioni

## 📝 Licenza

Questo progetto è open source. Sentiti libero di usarlo, modificarlo e distribuirlo per scopi educativi.

## 🎉 Crediti

Creato con ❤️ per rendere l'apprendimento dello spagnolo divertente e accessibile a tutti.

**¡Buena suerte con tu aventura española!** 🇪🇸✨
