// ===== LESSON DATA =====
const LESSONS_DATA = [
    {
        id: 1,
        title: "Saluti e Presentazioni",
        description: "Impara a presentarti e salutare in spagnolo",
        icon: "👋",
        duration: "15-20 min",
        xp: 100,
        vocabulary: [
            { spanish: "Hola", italian: "Ciao", pronunciation: "OH-lah" },
            { spanish: "Buenos días", italian: "Buongiorno", pronunciation: "BWAY-nohs DEE-ahs" },
            { spanish: "Buenas tardes", italian: "Buon pomeriggio", pronunciation: "BWAY-nahs TAR-dehs" },
            { spanish: "Buenas noches", italian: "Buonasera/Buonanotte", pronunciation: "BWAY-nahs NOH-chehs" },
            { spanish: "Me llamo", italian: "Mi chiamo", pronunciation: "meh YAH-moh" },
            { spanish: "Soy", italian: "Sono", pronunciation: "soy" },
            { spanish: "Mucho gusto", italian: "Piacere", pronunciation: "MOO-choh GOOS-toh" },
            { spanish: "¿Cómo te llamas?", italian: "Come ti chiami?", pronunciation: "KOH-moh teh YAH-mahs" },
            { spanish: "¿De dónde eres?", italian: "Di dove sei?", pronunciation: "deh DOHN-deh EH-rehs" },
            { spanish: "Soy de Italia", italian: "Sono dell'Italia", pronunciation: "soy deh ee-TAH-lee-ah" }
        ],
        phrases: [
            { spanish: "¡Hola! Me llamo María", italian: "Ciao! Mi chiamo Maria", context: "Presentazione informale" },
            { spanish: "Buenos días, ¿cómo está usted?", italian: "Buongiorno, come sta?", context: "Saluto formale" },
            { spanish: "Mucho gusto en conocerte", italian: "Piacere di conoscerti", context: "Dopo le presentazioni" },
            { spanish: "¿Habla italiano?", italian: "Parla italiano?", context: "Chiedere se parla italiano" },
            { spanish: "No hablo español muy bien", italian: "Non parlo spagnolo molto bene", context: "Scusarsi per il livello" }
        ],
        quiz: [
            {
                question: "Come si dice 'Ciao' in spagnolo?",
                options: ["Hola", "Buenos días", "Adiós", "Gracias"],
                correct: 0,
                explanation: "'Hola' è il saluto informale più comune in spagnolo."
            },
            {
                question: "Cosa significa 'Me llamo'?",
                options: ["Mi piace", "Mi chiamo", "Sono", "Vengo da"],
                correct: 1,
                explanation: "'Me llamo' significa 'mi chiamo' e si usa per presentarsi."
            },
            {
                question: "Come si risponde a '¿Cómo te llamas?'?",
                options: ["Soy de Italia", "Me llamo...", "Mucho gusto", "Buenos días"],
                correct: 1,
                explanation: "Si risponde con 'Me llamo...' seguito dal proprio nome."
            }
        ]
    },
    {
        id: 2,
        title: "In Hotel",
        description: "Check-in, richieste e problemi in hotel",
        icon: "🏨",
        duration: "15-20 min",
        xp: 100,
        vocabulary: [
            { spanish: "Hotel", italian: "Hotel", pronunciation: "oh-TEHL" },
            { spanish: "Habitación", italian: "Camera", pronunciation: "ah-bee-tah-see-OHN" },
            { spanish: "Reserva", italian: "Prenotazione", pronunciation: "reh-SEHR-bah" },
            { spanish: "Llave", italian: "Chiave", pronunciation: "YAH-beh" },
            { spanish: "Recepción", italian: "Reception", pronunciation: "reh-thehp-see-OHN" },
            { spanish: "Equipaje", italian: "Bagaglio", pronunciation: "eh-kee-PAH-heh" },
            { spanish: "Ascensor", italian: "Ascensore", pronunciation: "ah-thehn-SOHR" },
            { spanish: "Desayuno", italian: "Colazione", pronunciation: "deh-sah-YOO-noh" },
            { spanish: "Wifi", italian: "Wifi", pronunciation: "WEE-fee" },
            { spanish: "Aire acondicionado", italian: "Aria condizionata", pronunciation: "AH-ee-reh ah-kohn-dee-see-oh-NAH-doh" }
        ],
        phrases: [
            { spanish: "Tengo una reserva a nombre de...", italian: "Ho una prenotazione a nome di...", context: "Check-in" },
            { spanish: "¿Podría darme la llave de mi habitación?", italian: "Potrebbe darmi la chiave della mia camera?", context: "Richiedere la chiave" },
            { spanish: "¿A qué hora es el desayuno?", italian: "A che ora è la colazione?", context: "Informazioni sui servizi" },
            { spanish: "¿Hay wifi en el hotel?", italian: "C'è il wifi nell'hotel?", context: "Chiedere servizi" },
            { spanish: "El aire acondicionado no funciona", italian: "L'aria condizionata non funziona", context: "Segnalare problemi" }
        ],
        quiz: [
            {
                question: "Come si dice 'camera' in spagnolo?",
                options: ["Hotel", "Habitación", "Recepción", "Llave"],
                correct: 1,
                explanation: "'Habitación' significa camera d'hotel."
            },
            {
                question: "Cosa significa 'Tengo una reserva'?",
                options: ["Ho un problema", "Ho una prenotazione", "Ho una domanda", "Ho una valigia"],
                correct: 1,
                explanation: "'Tengo una reserva' significa 'ho una prenotazione'."
            },
            {
                question: "Come si chiede la chiave della camera?",
                options: ["¿Dónde está el ascensor?", "¿Podría darme la llave?", "¿Hay desayuno?", "¿Cuánto cuesta?"],
                correct: 1,
                explanation: "'¿Podría darme la llave?' significa 'potrebbe darmi la chiave?'."
            }
        ]
    },
    {
        id: 3,
        title: "Al Ristorante",
        description: "Ordinare cibo e bevande, chiedere il conto",
        icon: "🍽️",
        duration: "15-20 min",
        xp: 100,
        vocabulary: [
            { spanish: "Restaurante", italian: "Ristorante", pronunciation: "rehs-tah-oo-RAHN-teh" },
            { spanish: "Mesa", italian: "Tavolo", pronunciation: "MEH-sah" },
            { spanish: "Carta", italian: "Menu", pronunciation: "KAR-tah" },
            { spanish: "Camarero", italian: "Cameriere", pronunciation: "kah-mah-REH-roh" },
            { spanish: "Comida", italian: "Cibo", pronunciation: "koh-MEE-dah" },
            { spanish: "Bebida", italian: "Bevanda", pronunciation: "beh-BEE-dah" },
            { spanish: "Agua", italian: "Acqua", pronunciation: "AH-gwah" },
            { spanish: "Vino", italian: "Vino", pronunciation: "BEE-noh" },
            { spanish: "Cuenta", italian: "Conto", pronunciation: "KWEHN-tah" },
            { spanish: "Propina", italian: "Mancia", pronunciation: "proh-PEE-nah" }
        ],
        phrases: [
            { spanish: "¿Podríamos ver la carta, por favor?", italian: "Potremmo vedere il menu, per favore?", context: "Chiedere il menu" },
            { spanish: "Quisiera pedir...", italian: "Vorrei ordinare...", context: "Ordinare" },
            { spanish: "¿Qué me recomienda?", italian: "Cosa mi consiglia?", context: "Chiedere consigli" },
            { spanish: "La cuenta, por favor", italian: "Il conto, per favore", context: "Chiedere il conto" },
            { spanish: "¿Está incluido el servicio?", italian: "È incluso il servizio?", context: "Chiedere della mancia" }
        ],
        quiz: [
            {
                question: "Come si dice 'menu' in spagnolo?",
                options: ["Mesa", "Carta", "Comida", "Bebida"],
                correct: 1,
                explanation: "'Carta' significa menu in spagnolo."
            },
            {
                question: "Come si ordina qualcosa?",
                options: ["Quisiera pedir...", "¿Dónde está...?", "¿Cuánto cuesta...?", "No me gusta..."],
                correct: 0,
                explanation: "'Quisiera pedir...' significa 'vorrei ordinare...'."
            },
            {
                question: "Come si chiede il conto?",
                options: ["¿Qué hora es?", "La cuenta, por favor", "¿Dónde está el baño?", "Muchas gracias"],
                correct: 1,
                explanation: "'La cuenta, por favor' significa 'il conto, per favore'."
            }
        ]
    },
    {
        id: 4,
        title: "Shopping e Mercati",
        description: "Comprare, contrattare e pagare",
        icon: "🛍️",
        duration: "15-20 min",
        xp: 100,
        vocabulary: [
            { spanish: "Tienda", italian: "Negozio", pronunciation: "tee-EHN-dah" },
            { spanish: "Mercado", italian: "Mercato", pronunciation: "mer-KAH-doh" },
            { spanish: "Precio", italian: "Prezzo", pronunciation: "PREH-see-oh" },
            { spanish: "Dinero", italian: "Soldi", pronunciation: "dee-NEH-roh" },
            { spanish: "Tarjeta", italian: "Carta", pronunciation: "tar-HEH-tah" },
            { spanish: "Efectivo", italian: "Contanti", pronunciation: "eh-fehk-TEE-boh" },
            { spanish: "Barato", italian: "Economico", pronunciation: "bah-RAH-toh" },
            { spanish: "Caro", italian: "Caro", pronunciation: "KAH-roh" },
            { spanish: "Descuento", italian: "Sconto", pronunciation: "dehs-KWEHN-toh" },
            { spanish: "Talla", italian: "Taglia", pronunciation: "TAH-yah" }
        ],
        phrases: [
            { spanish: "¿Cuánto cuesta esto?", italian: "Quanto costa questo?", context: "Chiedere il prezzo" },
            { spanish: "¿Puedo pagar con tarjeta?", italian: "Posso pagare con la carta?", context: "Metodo di pagamento" },
            { spanish: "¿Hay descuento?", italian: "C'è uno sconto?", context: "Chiedere sconti" },
            { spanish: "Es muy caro", italian: "È molto caro", context: "Contrattare" },
            { spanish: "¿Tiene una talla más pequeña?", italian: "Ha una taglia più piccola?", context: "Chiedere taglie" }
        ],
        quiz: [
            {
                question: "Come si chiede il prezzo?",
                options: ["¿Dónde está?", "¿Cuánto cuesta?", "¿Qué hora es?", "¿Cómo se llama?"],
                correct: 1,
                explanation: "'¿Cuánto cuesta?' significa 'quanto costa?'."
            },
            {
                question: "Cosa significa 'barato'?",
                options: ["Caro", "Economico", "Grande", "Piccolo"],
                correct: 1,
                explanation: "'Barato' significa economico, a buon prezzo."
            },
            {
                question: "Come si dice 'posso pagare con la carta'?",
                options: ["¿Puedo pagar con tarjeta?", "¿Hay descuento?", "Es muy caro", "¿Qué talla tiene?"],
                correct: 0,
                explanation: "'¿Puedo pagar con tarjeta?' significa 'posso pagare con la carta?'."
            }
        ]
    },
    {
        id: 5,
        title: "Trasporti",
        description: "Metro, taxi, autobus e treni",
        icon: "🚇",
        duration: "15-20 min",
        xp: 100,
        vocabulary: [
            { spanish: "Metro", italian: "Metro", pronunciation: "MEH-troh" },
            { spanish: "Autobús", italian: "Autobus", pronunciation: "ah-oo-toh-BOOS" },
            { spanish: "Taxi", italian: "Taxi", pronunciation: "TAHK-see" },
            { spanish: "Tren", italian: "Treno", pronunciation: "trehn" },
            { spanish: "Estación", italian: "Stazione", pronunciation: "ehs-tah-see-OHN" },
            { spanish: "Billete", italian: "Biglietto", pronunciation: "bee-YEH-teh" },
            { spanish: "Parada", italian: "Fermata", pronunciation: "pah-RAH-dah" },
            { spanish: "Aeropuerto", italian: "Aeroporto", pronunciation: "ah-eh-roh-PWEHR-toh" },
            { spanish: "Dirección", italian: "Direzione", pronunciation: "dee-rehk-see-OHN" },
            { spanish: "Horario", italian: "Orario", pronunciation: "oh-RAH-ree-oh" }
        ],
        phrases: [
            { spanish: "¿Dónde está la estación de metro?", italian: "Dov'è la stazione della metro?", context: "Chiedere direzioni" },
            { spanish: "Un billete para el centro, por favor", italian: "Un biglietto per il centro, per favore", context: "Comprare biglietti" },
            { spanish: "¿Cuánto cuesta el taxi al aeropuerto?", italian: "Quanto costa il taxi per l'aeroporto?", context: "Chiedere tariffe" },
            { spanish: "¿A qué hora sale el próximo tren?", italian: "A che ora parte il prossimo treno?", context: "Orari" },
            { spanish: "¿Esta parada es para ir a...?", italian: "Questa fermata è per andare a...?", context: "Confermare destinazione" }
        ],
        quiz: [
            {
                question: "Come si dice 'biglietto' in spagnolo?",
                options: ["Billete", "Estación", "Parada", "Horario"],
                correct: 0,
                explanation: "'Billete' significa biglietto in spagnolo."
            },
            {
                question: "Come si chiede dov'è la stazione?",
                options: ["¿Cuánto cuesta?", "¿Dónde está la estación?", "¿A qué hora sale?", "¿Qué línea es?"],
                correct: 1,
                explanation: "'¿Dónde está la estación?' significa 'dov'è la stazione?'."
            },
            {
                question: "Cosa significa 'parada'?",
                options: ["Treno", "Biglietto", "Fermata", "Orario"],
                correct: 2,
                explanation: "'Parada' significa fermata dell'autobus o metro."
            }
        ]
    },
    {
        id: 6,
        title: "Direzioni e Orientamento",
        description: "Chiedere strada e orientarsi in città",
        icon: "🗺️",
        duration: "15-20 min",
        xp: 100,
        vocabulary: [
            { spanish: "Calle", italian: "Strada", pronunciation: "KAH-yeh" },
            { spanish: "Plaza", italian: "Piazza", pronunciation: "PLAH-thah" },
            { spanish: "Derecha", italian: "Destra", pronunciation: "deh-REH-chah" },
            { spanish: "Izquierda", italian: "Sinistra", pronunciation: "eeth-kee-EHR-dah" },
            { spanish: "Recto", italian: "Dritto", pronunciation: "REHK-toh" },
            { spanish: "Cerca", italian: "Vicino", pronunciation: "THER-kah" },
            { spanish: "Lejos", italian: "Lontano", pronunciation: "LEH-hohs" },
            { spanish: "Mapa", italian: "Mappa", pronunciation: "MAH-pah" },
            { spanish: "Perdido", italian: "Perso", pronunciation: "per-DEE-doh" },
            { spanish: "Ayuda", italian: "Aiuto", pronunciation: "ah-YOO-dah" }
        ],
        phrases: [
            { spanish: "¿Dónde está...?", italian: "Dov'è...?", context: "Chiedere dove si trova qualcosa" },
            { spanish: "¿Cómo llego a...?", italian: "Come arrivo a...?", context: "Chiedere indicazioni" },
            { spanish: "Estoy perdido/a", italian: "Sono perso/a", context: "Dire che si è persi" },
            { spanish: "¿Está cerca de aquí?", italian: "È vicino a qui?", context: "Chiedere distanza" },
            { spanish: "Siga recto y gire a la derecha", italian: "Vada dritto e giri a destra", context: "Dare indicazioni" }
        ],
        quiz: [
            {
                question: "Come si dice 'destra' in spagnolo?",
                options: ["Izquierda", "Derecha", "Recto", "Cerca"],
                correct: 1,
                explanation: "'Derecha' significa destra in spagnolo."
            },
            {
                question: "Come si chiede dov'è qualcosa?",
                options: ["¿Cómo está?", "¿Dónde está?", "¿Qué es?", "¿Cuándo es?"],
                correct: 1,
                explanation: "'¿Dónde está?' significa 'dov'è?'."
            },
            {
                question: "Cosa significa 'estoy perdido'?",
                options: ["Sono stanco", "Sono perso", "Sono felice", "Sono italiano"],
                correct: 1,
                explanation: "'Estoy perdido' significa 'sono perso'."
            }
        ]
    },
    {
        id: 7,
        title: "Emergenze e Salute",
        description: "Farmacia, medico e situazioni di emergenza",
        icon: "🏥",
        duration: "15-20 min",
        xp: 100,
        vocabulary: [
            { spanish: "Hospital", italian: "Ospedale", pronunciation: "ohs-pee-TAHL" },
            { spanish: "Médico", italian: "Medico", pronunciation: "MEH-dee-koh" },
            { spanish: "Farmacia", italian: "Farmacia", pronunciation: "far-MAH-see-ah" },
            { spanish: "Dolor", italian: "Dolore", pronunciation: "doh-LOHR" },
            { spanish: "Enfermo", italian: "Malato", pronunciation: "ehn-FEHR-moh" },
            { spanish: "Medicina", italian: "Medicina", pronunciation: "meh-dee-SEE-nah" },
            { spanish: "Emergencia", italian: "Emergenza", pronunciation: "eh-mer-HEHN-see-ah" },
            { spanish: "Ayuda", italian: "Aiuto", pronunciation: "ah-YOO-dah" },
            { spanish: "Policía", italian: "Polizia", pronunciation: "poh-lee-SEE-ah" },
            { spanish: "Seguro", italian: "Assicurazione", pronunciation: "seh-GOO-roh" }
        ],
        phrases: [
            { spanish: "Necesito un médico", italian: "Ho bisogno di un medico", context: "Emergenza medica" },
            { spanish: "¿Dónde está la farmacia más cercana?", italian: "Dov'è la farmacia più vicina?", context: "Cercare farmacia" },
            { spanish: "Me duele la cabeza", italian: "Mi fa male la testa", context: "Descrivere sintomi" },
            { spanish: "¿Tiene algo para el dolor?", italian: "Ha qualcosa per il dolore?", context: "Chiedere medicine" },
            { spanish: "Es una emergencia", italian: "È un'emergenza", context: "Situazione urgente" }
        ],
        quiz: [
            {
                question: "Come si dice 'ho bisogno di un medico'?",
                options: ["Quiero un médico", "Necesito un médico", "Busco un médico", "Tengo un médico"],
                correct: 1,
                explanation: "'Necesito un médico' significa 'ho bisogno di un medico'."
            },
            {
                question: "Cosa significa 'me duele'?",
                options: ["Mi piace", "Mi fa male", "Mi serve", "Mi manca"],
                correct: 1,
                explanation: "'Me duele' significa 'mi fa male'."
            },
            {
                question: "Come si dice 'farmacia' in spagnolo?",
                options: ["Hospital", "Médico", "Farmacia", "Medicina"],
                correct: 2,
                explanation: "'Farmacia' si dice uguale in spagnolo e italiano."
            }
        ]
    },
    {
        id: 8,
        title: "Tempo Libero",
        description: "Musei, spiaggia e attività ricreative",
        icon: "🏖️",
        duration: "15-20 min",
        xp: 100,
        vocabulary: [
            { spanish: "Museo", italian: "Museo", pronunciation: "moo-SEH-oh" },
            { spanish: "Playa", italian: "Spiaggia", pronunciation: "PLAH-yah" },
            { spanish: "Parque", italian: "Parco", pronunciation: "PAR-keh" },
            { spanish: "Cine", italian: "Cinema", pronunciation: "SEE-neh" },
            { spanish: "Teatro", italian: "Teatro", pronunciation: "teh-AH-troh" },
            { spanish: "Entrada", italian: "Biglietto d'ingresso", pronunciation: "ehn-TRAH-dah" },
            { spanish: "Horario", italian: "Orario", pronunciation: "oh-RAH-ree-oh" },
            { spanish: "Turista", italian: "Turista", pronunciation: "too-REES-tah" },
            { spanish: "Foto", italian: "Foto", pronunciation: "FOH-toh" },
            { spanish: "Recuerdo", italian: "Ricordo/Souvenir", pronunciation: "reh-KWEHR-doh" }
        ],
        phrases: [
            { spanish: "¿A qué hora abre el museo?", italian: "A che ora apre il museo?", context: "Chiedere orari" },
            { spanish: "¿Cuánto cuesta la entrada?", italian: "Quanto costa il biglietto d'ingresso?", context: "Chiedere prezzi" },
            { spanish: "¿Se puede tomar fotos aquí?", italian: "Si possono fare foto qui?", context: "Chiedere permessi" },
            { spanish: "¿Dónde está la playa más bonita?", italian: "Dov'è la spiaggia più bella?", context: "Chiedere consigli" },
            { spanish: "¿Qué me recomienda visitar?", italian: "Cosa mi consiglia di visitare?", context: "Chiedere suggerimenti" }
        ],
        quiz: [
            {
                question: "Come si dice 'spiaggia' in spagnolo?",
                options: ["Playa", "Parque", "Museo", "Cine"],
                correct: 0,
                explanation: "'Playa' significa spiaggia in spagnolo."
            },
            {
                question: "Come si chiede l'orario di apertura?",
                options: ["¿Cuánto cuesta?", "¿A qué hora abre?", "¿Dónde está?", "¿Qué es esto?"],
                correct: 1,
                explanation: "'¿A qué hora abre?' significa 'a che ora apre?'."
            },
            {
                question: "Cosa significa 'entrada'?",
                options: ["Uscita", "Biglietto d'ingresso", "Orario", "Museo"],
                correct: 1,
                explanation: "'Entrada' significa biglietto d'ingresso o entrata."
            }
        ]
    },
    {
        id: 9,
        title: "Conversazione Base",
        description: "Opinioni, tempo atmosferico e famiglia",
        icon: "💬",
        duration: "15-20 min",
        xp: 100,
        vocabulary: [
            { spanish: "Tiempo", italian: "Tempo (atmosferico)", pronunciation: "tee-EHM-poh" },
            { spanish: "Sol", italian: "Sole", pronunciation: "sohl" },
            { spanish: "Lluvia", italian: "Pioggia", pronunciation: "YOO-bee-ah" },
            { spanish: "Calor", italian: "Caldo", pronunciation: "kah-LOHR" },
            { spanish: "Frío", italian: "Freddo", pronunciation: "FREE-oh" },
            { spanish: "Familia", italian: "Famiglia", pronunciation: "fah-MEE-lee-ah" },
            { spanish: "Trabajo", italian: "Lavoro", pronunciation: "trah-BAH-hoh" },
            { spanish: "Vacaciones", italian: "Vacanze", pronunciation: "bah-kah-see-OH-nehs" },
            { spanish: "Me gusta", italian: "Mi piace", pronunciation: "meh GOOS-tah" },
            { spanish: "No me gusta", italian: "Non mi piace", pronunciation: "noh meh GOOS-tah" }
        ],
        phrases: [
            { spanish: "¿Qué tiempo hace hoy?", italian: "Che tempo fa oggi?", context: "Parlare del tempo" },
            { spanish: "Hace mucho calor", italian: "Fa molto caldo", context: "Descrivere il tempo" },
            { spanish: "¿A qué te dedicas?", italian: "Di cosa ti occupi?", context: "Chiedere del lavoro" },
            { spanish: "Estoy de vacaciones", italian: "Sono in vacanza", context: "Parlare di sé" },
            { spanish: "Me gusta mucho España", italian: "Mi piace molto la Spagna", context: "Esprimere opinioni" }
        ],
        quiz: [
            {
                question: "Come si dice 'mi piace' in spagnolo?",
                options: ["Me gusta", "No me gusta", "Me llamo", "Me duele"],
                correct: 0,
                explanation: "'Me gusta' significa 'mi piace' in spagnolo."
            },
            {
                question: "Come si chiede che tempo fa?",
                options: ["¿Qué hora es?", "¿Qué tiempo hace?", "¿Cómo estás?", "¿Dónde vives?"],
                correct: 1,
                explanation: "'¿Qué tiempo hace?' significa 'che tempo fa?'."
            },
            {
                question: "Cosa significa 'estoy de vacaciones'?",
                options: ["Sono stanco", "Sono in vacanza", "Sono malato", "Sono felice"],
                correct: 1,
                explanation: "'Estoy de vacaciones' significa 'sono in vacanza'."
            }
        ]
    },
    {
        id: 10,
        title: "Situazioni Complesse",
        description: "Reclami, spiegazioni e conversazioni avanzate",
        icon: "🎯",
        duration: "15-20 min",
        xp: 150,
        vocabulary: [
            { spanish: "Problema", italian: "Problema", pronunciation: "proh-BLEH-mah" },
            { spanish: "Queja", italian: "Reclamo", pronunciation: "KEH-hah" },
            { spanish: "Solución", italian: "Soluzione", pronunciation: "soh-loo-see-OHN" },
            { spanish: "Disculpe", italian: "Mi scusi", pronunciation: "dees-KOOL-peh" },
            { spanish: "Perdón", italian: "Scusi/Perdono", pronunciation: "per-DOHN" },
            { spanish: "Entiendo", italian: "Capisco", pronunciation: "ehn-tee-EHN-doh" },
            { spanish: "No entiendo", italian: "Non capisco", pronunciation: "noh ehn-tee-EHN-doh" },
            { spanish: "¿Puede repetir?", italian: "Può ripetere?", pronunciation: "PWEH-deh reh-peh-TEER" },
            { spanish: "Más despacio", italian: "Più lentamente", pronunciation: "mahs dehs-PAH-see-oh" },
            { spanish: "Gracias por su ayuda", italian: "Grazie per il suo aiuto", pronunciation: "GRAH-see-ahs por soo ah-YOO-dah" }
        ],
        phrases: [
            { spanish: "Tengo un problema con...", italian: "Ho un problema con...", context: "Segnalare problemi" },
            { spanish: "No entiendo, ¿puede repetir?", italian: "Non capisco, può ripetere?", context: "Chiedere chiarimenti" },
            { spanish: "¿Habla más despacio, por favor?", italian: "Parla più lentamente, per favore?", context: "Chiedere di parlare lentamente" },
            { spanish: "Disculpe, ¿me puede ayudar?", italian: "Mi scusi, mi può aiutare?", context: "Chiedere aiuto" },
            { spanish: "Gracias por su paciencia", italian: "Grazie per la sua pazienza", context: "Ringraziare" }
        ],
        quiz: [
            {
                question: "Come si dice 'non capisco' in spagnolo?",
                options: ["No entiendo", "No me gusta", "No tengo", "No quiero"],
                correct: 0,
                explanation: "'No entiendo' significa 'non capisco'."
            },
            {
                question: "Come si chiede di ripetere?",
                options: ["¿Puede hablar?", "¿Puede repetir?", "¿Puede ayudar?", "¿Puede venir?"],
                correct: 1,
                explanation: "'¿Puede repetir?' significa 'può ripetere?'."
            },
            {
                question: "Cosa significa 'más despacio'?",
                options: ["Più veloce", "Più lentamente", "Più forte", "Più piano"],
                correct: 1,
                explanation: "'Más despacio' significa 'più lentamente'."
            }
        ]
    }
];

// ===== LESSON UTILITIES =====
function getLessonById(id) {
    return LESSONS_DATA.find(lesson => lesson.id === id);
}

function getAllLessons() {
    return LESSONS_DATA;
}

function getLessonProgress(lessonId) {
    const progress = JSON.parse(localStorage.getItem('lessonProgress') || '{}');
    return progress[lessonId] || { completed: false, score: 0, timeSpent: 0 };
}

function saveLessonProgress(lessonId, progressData) {
    const allProgress = JSON.parse(localStorage.getItem('lessonProgress') || '{}');
    allProgress[lessonId] = progressData;
    localStorage.setItem('lessonProgress', JSON.stringify(allProgress));
}

function getCompletedLessonsCount() {
    const progress = JSON.parse(localStorage.getItem('lessonProgress') || '{}');
    return Object.values(progress).filter(p => p.completed).length;
}

function getTotalWordsLearned() {
    const progress = JSON.parse(localStorage.getItem('lessonProgress') || '{}');
    let totalWords = 0;
    
    Object.keys(progress).forEach(lessonId => {
        if (progress[lessonId].completed) {
            const lesson = getLessonById(parseInt(lessonId));
            if (lesson) {
                totalWords += lesson.vocabulary.length;
            }
        }
    });
    
    return totalWords;
}

function getTotalStudyTime() {
    const progress = JSON.parse(localStorage.getItem('lessonProgress') || '{}');
    return Object.values(progress).reduce((total, p) => total + (p.timeSpent || 0), 0);
}

function getAverageQuizAccuracy() {
    const progress = JSON.parse(localStorage.getItem('lessonProgress') || '{}');
    const completedLessons = Object.values(progress).filter(p => p.completed && p.score !== undefined);
    
    if (completedLessons.length === 0) return 0;
    
    const totalScore = completedLessons.reduce((sum, p) => sum + p.score, 0);
    return Math.round(totalScore / completedLessons.length);
}
