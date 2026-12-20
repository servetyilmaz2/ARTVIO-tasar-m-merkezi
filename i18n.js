(() => {
  const keys = [
    "Ana menü", "Genel Bakış", "Yorumlar", "Analiz", "Hesaplar", "Hakkımızda", "İletişim",
    "Demo akışı canlı", "Renkli", "Dil seçin", "DATAVEX demo çalışma alanı",
    "Sosyal platform bağlantısı yok", "Uygulama hakkında", "Markanızın sesi,",
    "tek bir yerde.", "Sosyal medya yorumlarını takip edin, duyguları anlayın.",
    "Tarih aralığı", "Son 2 ay", "Son 30 gün", "Son 7 gün", "Özet istatistikler",
    "Tüm yorumları göster", "Toplam yorum", "önceki döneme göre",
    "Olumlu yorumları göster", "Olumlu yorum", "Yanıt bekleyen yorumları göster",
    "Yanıt bekleyen", "yorum", "bugün eklendi", "Yorum istatistikleri",
    "Yorum kaynakları", "Platformlara göre dağılım", "Tablo", "CSV indir",
    "Tıklayarak kaynağa göre filtrele", "9 kaynak", "Yorum eğilimi",
    "Son 8 haftadaki değişim", "önceki döneme göre", "Toplam yorum", "Olumlu duygu",
    "HIZLI ANALİZ", "Bir yorumu analiz edin", "Yorumu yapıştırın, duygusunu anında keşfedin.",
    "Analiz edilecek sosyal medya yorumu", "Yorumu analiz et",
    "TOPLULUĞUNUZDAN", "Son yorumlar", "Yorumları filtrele", "Tüm yorumlar",
    "Olumlu", "Olumsuz", "Nötr", "Platforma göre filtrele", "Tüm platformlar",
    "Yorumlarda ara...", "Otomatik AI yanıtı", "Görünen yorumları CSV indir",
    "Yorum görünümü", "Kartlar", "Yazar", "Platform", "Yorum", "Duygu", "Durum",
    "Zaman", "İşlem", "Bu filtrelerle eşleşen yorum yok.", "Daha fazla yorum göster",
    "ŞİRKET HESAPLARI", "Sosyal medya bağlantıları",
    "Hesaplarını bağlayıp yorumları tek akışta topla.",
    "Gerçek hesap bağlantısı bekleniyor.",
    "Şu an görünen yorumlar ve canlı sayaçlar demo verisidir. Otomatik yanıt için platformların yorum okuma/yazma API’leri ve gerekli onaylar yapılandırılmalıdır.",
    "Bağlı değil", "Kurulum bilgisi", "Simüle edilmiş canlı akış · son güncelleme",
    "Akışı duraklat", "Akışı başlat", "HAKKIMIZDA",
    "Duyguları veriye, veriyi kararına dönüştürüyoruz.",
    "DATAVEX; marka ve topluluk yöneticilerinin sosyal medya yorumlarını tek ekrandan takip etmesine, duygu analizi yapmasına ve daha hızlı yanıtlar hazırlamasına yardımcı olan kurumsal bir sosyal içgörü platformudur.",
    "Canlı izleme", "Çoklu duygu analizi", "Tek panel", "Tüm sosyal kanallar",
    "İLETİŞİM", "DATAVEX ekibiyle iletişime geçin",
    "Kurumsal çözümler, demo talepleriniz ve destek için bize ulaşabilirsiniz.",
    "Telefon", "Pazartesi - Cuma, 09:00 - 18:00", "E-posta",
    "İş birliği ve genel talepler", "Adres", "İstanbul, Türkiye", "Ad Soyad",
    "Adınız Soyadınız", "Size nasıl yardımcı olabiliriz?", "Mesaj gönder",
    "Markanızın sesini daha iyi duyun.", "Yorum ayrıntıları",
    "Yoruma yanıt taslağı oluştur", "Yorumu paylaş veya kopyala",
    "Duygu analizi", "Olumlu", "Olumsuz", "Nötr", "Yorum detayı",
    "Yapay zekâ ile yanıt öner", "Yanıt taslağı", "Yanıtınızı yazın...",
    "Taslağı kaydet", "Vazgeç", "Yanıt", "Detay", "Yanıt bekliyor",
    "Takip edildi", "Uygulamadan kaldır", "Hesabı bağla", "Sunucu ayarı gerekli",
    "Sunucu bağlantısı yok", "Sunucu denetleniyor", "Hesap bağlantı sunucusu henüz hazır değil.",
    "Uygulama izinlerini ve geri dönüş adresini kontrol edin.",
    "Siyah-beyaz", "Siyah-beyaz temayı aç", "Renkli temaya geç",
    "Yapay zekâ yanıtlarının otomatik taslak oluşturmasını aç/kapat"
  ];

  const catalogs = {
    en: [
      "Main menu", "Overview", "Comments", "Analytics", "Accounts", "About us", "Contact",
      "Demo feed live", "Color", "Choose language", "DATAVEX demo workspace",
      "No social accounts connected", "About the app", "Your brand's voice,",
      "all in one place.", "Track social media comments and understand sentiment.",
      "Date range", "Last 2 months", "Last 30 days", "Last 7 days", "Summary statistics",
      "Show all comments", "Total comments", "compared to the previous period",
      "Show positive comments", "Positive comments", "Show comments awaiting a reply",
      "Awaiting reply", "comments", "added today", "Comment statistics",
      "Comment sources", "Distribution by platform", "Table", "Download CSV",
      "Click to filter by source", "9 sources", "Comment trends",
      "Change over the last 8 weeks", "compared to the previous period", "Total comments", "Positive sentiment",
      "QUICK ANALYSIS", "Analyze a comment", "Paste a comment to discover its sentiment instantly.",
      "Social media comment to analyze", "Analyze comment",
      "FROM YOUR COMMUNITY", "Recent comments", "Filter comments", "All comments",
      "Positive", "Negative", "Neutral", "Filter by platform", "All platforms",
      "Search comments...", "Automatic AI replies", "Export visible comments to CSV",
      "Comment view", "Cards", "Author", "Platform", "Comment", "Sentiment", "Status",
      "Time", "Action", "No comments match these filters.", "Load more comments",
      "SOCIAL ACCOUNTS", "Social media connections",
      "Connect your accounts and bring comments into one feed.",
      "Waiting for a real account connection.",
      "Comments and live counters shown are demo data. Comment read/write APIs and required permissions must be configured for automatic replies.",
      "Not connected", "Setup instructions", "Simulated live feed · last updated",
      "Pause feed", "Start feed", "ABOUT US",
      "Turning sentiment into insight, and insight into action.",
      "DATAVEX helps brand and community managers monitor social comments, analyze sentiment, and prepare faster replies from one business-ready platform.",
      "Live monitoring", "Multilingual sentiment analysis", "One dashboard", "All social channels",
      "CONTACT", "Get in touch with the DATAVEX team",
      "Contact us for business solutions, demos, and support.",
      "Phone", "Monday - Friday, 9:00 AM - 6:00 PM", "Email",
      "Partnerships and general inquiries", "Address", "Istanbul, Türkiye", "Full name",
      "Your full name", "How can we help?", "Send message",
      "Hear your brand more clearly.", "Comment details",
      "Create a reply draft", "Share or copy comment",
      "Sentiment analysis", "Positive", "Negative", "Neutral", "View comment",
      "Suggest a reply with AI", "Reply draft", "Write your reply...",
      "Save draft", "Cancel", "Reply", "Details", "Awaiting reply",
      "Followed", "Remove from app", "Connect account", "Server setup required",
      "Server connection unavailable", "Checking server", "The account connection server is not ready yet.",
      "Check app permissions and the callback URL.",
      "Black and white", "Enable black-and-white theme", "Switch to color theme",
      "Toggle automatic AI reply drafts"
    ],
    de: [
      "Hauptmenü", "Übersicht", "Kommentare", "Analyse", "Konten", "Über uns", "Kontakt",
      "Demo-Feed live", "Farbig", "Sprache wählen", "DATAVEX-Demo-Arbeitsbereich",
      "Keine sozialen Konten verbunden", "Über die App", "Die Stimme Ihrer Marke,",
      "alles an einem Ort.", "Verfolgen Sie Social-Media-Kommentare und erkennen Sie Stimmungen.",
      "Zeitraum", "Letzte 2 Monate", "Letzte 30 Tage", "Letzte 7 Tage", "Übersichtsstatistiken",
      "Alle Kommentare anzeigen", "Kommentare gesamt", "im Vergleich zum Vorzeitraum",
      "Positive Kommentare anzeigen", "Positive Kommentare", "Kommentare mit ausstehender Antwort anzeigen",
      "Antwort ausstehend", "Kommentare", "heute hinzugefügt", "Kommentarstatistiken",
      "Kommentarquellen", "Verteilung nach Plattform", "Tabelle", "CSV herunterladen",
      "Klicken, um nach Quelle zu filtern", "9 Quellen", "Kommentarentwicklung",
      "Änderung der letzten 8 Wochen", "im Vergleich zum Vorzeitraum", "Kommentare gesamt", "Positive Stimmung",
      "SCHNELLANALYSE", "Kommentar analysieren", "Fügen Sie einen Kommentar ein und erkennen Sie sofort seine Stimmung.",
      "Zu analysierender Social-Media-Kommentar", "Kommentar analysieren",
      "AUS IHRER COMMUNITY", "Neueste Kommentare", "Kommentare filtern", "Alle Kommentare",
      "Positiv", "Negativ", "Neutral", "Nach Plattform filtern", "Alle Plattformen",
      "Kommentare suchen...", "Automatische KI-Antworten", "Sichtbare Kommentare als CSV exportieren",
      "Kommentaransicht", "Karten", "Autor", "Plattform", "Kommentar", "Stimmung", "Status",
      "Zeit", "Aktion", "Keine Kommentare für diese Filter.", "Mehr Kommentare anzeigen",
      "SOZIALE KONTEN", "Social-Media-Verbindungen",
      "Verbinden Sie Ihre Konten und bündeln Sie Kommentare in einem Feed.",
      "Warte auf eine echte Kontoverbindung.",
      "Kommentare und Live-Zähler sind Demo-Daten. Für automatische Antworten müssen Kommentar-APIs und Berechtigungen eingerichtet sein.",
      "Nicht verbunden", "Einrichtungshinweise", "Simulierter Live-Feed · zuletzt aktualisiert",
      "Feed pausieren", "Feed starten", "ÜBER UNS",
      "Stimmungen in Erkenntnisse und Erkenntnisse in Entscheidungen verwandeln.",
      "DATAVEX unterstützt Marken- und Community-Teams dabei, Kommentare zentral zu überwachen, Stimmungen zu analysieren und schneller zu antworten.",
      "Live-Überwachung", "Mehrsprachige Stimmungsanalyse", "Ein Dashboard", "Alle sozialen Kanäle",
      "KONTAKT", "Kontaktieren Sie das DATAVEX-Team",
      "Kontaktieren Sie uns für Geschäftslösungen, Demos und Support.",
      "Telefon", "Montag - Freitag, 09:00 - 18:00", "E-Mail",
      "Partnerschaften und allgemeine Anfragen", "Adresse", "Istanbul, Türkei", "Vor- und Nachname",
      "Ihr vollständiger Name", "Wie können wir helfen?", "Nachricht senden",
      "Hören Sie Ihre Marke klarer.", "Kommentardetails",
      "Antwortentwurf erstellen", "Kommentar teilen oder kopieren",
      "Stimmungsanalyse", "Positiv", "Negativ", "Neutral", "Kommentar ansehen",
      "KI-Antwort vorschlagen", "Antwortentwurf", "Antwort schreiben...",
      "Entwurf speichern", "Abbrechen", "Antwort", "Details", "Antwort ausstehend",
      "Beobachtet", "Aus der App entfernen", "Konto verbinden", "Servereinrichtung erforderlich",
      "Serververbindung nicht verfügbar", "Server wird geprüft", "Der Kontoverbindungsserver ist noch nicht bereit.",
      "App-Berechtigungen und Callback-URL prüfen.",
      "Schwarz-Weiß", "Schwarz-Weiß-Design aktivieren", "Zum Farbdesign wechseln",
      "Automatische KI-Antwortentwürfe umschalten"
    ],
    fr: [
      "Menu principal", "Vue d’ensemble", "Commentaires", "Analyses", "Comptes", "À propos", "Contact",
      "Flux démo en direct", "Couleur", "Choisir la langue", "Espace de démonstration DATAVEX",
      "Aucun compte social connecté", "À propos de l’application", "La voix de votre marque,",
      "au même endroit.", "Suivez les commentaires sur les réseaux sociaux et comprenez les sentiments.",
      "Période", "2 derniers mois", "30 derniers jours", "7 derniers jours", "Statistiques récapitulatives",
      "Afficher tous les commentaires", "Commentaires au total", "par rapport à la période précédente",
      "Afficher les commentaires positifs", "Commentaires positifs", "Afficher les commentaires en attente de réponse",
      "En attente de réponse", "commentaires", "ajoutés aujourd’hui", "Statistiques des commentaires",
      "Sources des commentaires", "Répartition par plateforme", "Tableau", "Télécharger CSV",
      "Cliquez pour filtrer par source", "9 sources", "Tendance des commentaires",
      "Évolution sur les 8 dernières semaines", "par rapport à la période précédente", "Commentaires au total", "Sentiment positif",
      "ANALYSE RAPIDE", "Analyser un commentaire", "Collez un commentaire pour découvrir son sentiment instantanément.",
      "Commentaire à analyser", "Analyser le commentaire",
      "DE VOTRE COMMUNAUTÉ", "Commentaires récents", "Filtrer les commentaires", "Tous les commentaires",
      "Positif", "Négatif", "Neutre", "Filtrer par plateforme", "Toutes les plateformes",
      "Rechercher des commentaires...", "Réponses IA automatiques", "Exporter les commentaires visibles en CSV",
      "Vue des commentaires", "Cartes", "Auteur", "Plateforme", "Commentaire", "Sentiment", "Statut",
      "Heure", "Action", "Aucun commentaire ne correspond à ces filtres.", "Afficher plus de commentaires",
      "COMPTES SOCIAUX", "Connexions aux réseaux sociaux",
      "Connectez vos comptes et rassemblez les commentaires dans un seul flux.",
      "En attente d’une connexion réelle.",
      "Les commentaires et compteurs affichés sont des données de démonstration. Configurez les API et autorisations nécessaires pour répondre automatiquement.",
      "Non connecté", "Instructions de configuration", "Flux simulé · dernière mise à jour",
      "Mettre en pause", "Démarrer le flux", "À PROPOS",
      "Transformez les émotions en données et les données en décisions.",
      "DATAVEX aide les équipes de marque à suivre les commentaires, analyser les sentiments et préparer des réponses plus rapidement.",
      "Suivi en direct", "Analyse multilingue des sentiments", "Un tableau de bord", "Tous les réseaux sociaux",
      "CONTACT", "Contacter l’équipe DATAVEX",
      "Contactez-nous pour les solutions professionnelles, les démos et l’assistance.",
      "Téléphone", "Du lundi au vendredi, 9 h - 18 h", "E-mail",
      "Partenariats et demandes générales", "Adresse", "Istanbul, Turquie", "Nom complet",
      "Votre nom complet", "Comment pouvons-nous vous aider ?", "Envoyer le message",
      "Écoutez mieux votre marque.", "Détails du commentaire",
      "Créer un brouillon de réponse", "Partager ou copier le commentaire",
      "Analyse des sentiments", "Positif", "Négatif", "Neutre", "Voir le commentaire",
      "Proposer une réponse avec l’IA", "Brouillon de réponse", "Rédigez votre réponse...",
      "Enregistrer le brouillon", "Annuler", "Répondre", "Détails", "En attente de réponse",
      "Suivi", "Retirer de l’application", "Connecter le compte", "Configuration serveur requise",
      "Connexion au serveur indisponible", "Vérification du serveur", "Le serveur de connexion des comptes n’est pas encore prêt.",
      "Vérifiez les autorisations de l’application et l’URL de rappel.",
      "Noir et blanc", "Activer le thème noir et blanc", "Revenir au thème couleur",
      "Activer/désactiver les brouillons de réponse IA automatiques"
    ],
    es: [
      "Menú principal", "Resumen", "Comentarios", "Análisis", "Cuentas", "Sobre nosotros", "Contacto",
      "Demo en directo", "Color", "Elegir idioma", "Espacio de demostración DATAVEX",
      "No hay cuentas sociales conectadas", "Acerca de la aplicación", "La voz de tu marca,",
      "en un solo lugar.", "Sigue los comentarios en redes sociales y comprende el sentimiento.",
      "Período", "Últimos 2 meses", "Últimos 30 días", "Últimos 7 días", "Estadísticas resumidas",
      "Mostrar todos los comentarios", "Comentarios totales", "en comparación con el período anterior",
      "Mostrar comentarios positivos", "Comentarios positivos", "Mostrar comentarios pendientes de respuesta",
      "Pendiente de respuesta", "comentarios", "añadidos hoy", "Estadísticas de comentarios",
      "Fuentes de comentarios", "Distribución por plataforma", "Tabla", "Descargar CSV",
      "Haz clic para filtrar por fuente", "9 fuentes", "Tendencia de comentarios",
      "Cambio en las últimas 8 semanas", "en comparación con el período anterior", "Comentarios totales", "Sentimiento positivo",
      "ANÁLISIS RÁPIDO", "Analizar un comentario", "Pega un comentario y descubre su sentimiento al instante.",
      "Comentario de redes sociales para analizar", "Analizar comentario",
      "DE TU COMUNIDAD", "Comentarios recientes", "Filtrar comentarios", "Todos los comentarios",
      "Positivo", "Negativo", "Neutral", "Filtrar por plataforma", "Todas las plataformas",
      "Buscar comentarios...", "Respuestas automáticas con IA", "Exportar comentarios visibles a CSV",
      "Vista de comentarios", "Tarjetas", "Autor", "Plataforma", "Comentario", "Sentimiento", "Estado",
      "Hora", "Acción", "Ningún comentario coincide con estos filtros.", "Mostrar más comentarios",
      "CUENTAS SOCIALES", "Conexiones de redes sociales",
      "Conecta tus cuentas y reúne los comentarios en un solo flujo.",
      "Esperando una conexión real.",
      "Los comentarios y contadores son datos de demostración. Configura las API y permisos necesarios para responder automáticamente.",
      "No conectado", "Instrucciones de configuración", "Flujo simulado · última actualización",
      "Pausar flujo", "Iniciar flujo", "SOBRE NOSOTROS",
      "Convertimos sentimientos en datos y datos en decisiones.",
      "DATAVEX ayuda a los equipos de marca a supervisar comentarios, analizar sentimientos y preparar respuestas con mayor rapidez.",
      "Seguimiento en directo", "Análisis de sentimiento multilingüe", "Un panel", "Todos los canales sociales",
      "CONTACTO", "Contacta con el equipo de DATAVEX",
      "Escríbenos para soluciones empresariales, demostraciones y asistencia.",
      "Teléfono", "Lunes - viernes, 9:00 - 18:00", "Correo electrónico",
      "Colaboraciones y consultas generales", "Dirección", "Estambul, Turquía", "Nombre completo",
      "Tu nombre completo", "¿Cómo podemos ayudarte?", "Enviar mensaje",
      "Escucha mejor a tu marca.", "Detalles del comentario",
      "Crear borrador de respuesta", "Compartir o copiar comentario",
      "Análisis de sentimiento", "Positivo", "Negativo", "Neutral", "Ver comentario",
      "Sugerir respuesta con IA", "Borrador de respuesta", "Escribe tu respuesta...",
      "Guardar borrador", "Cancelar", "Responder", "Detalles", "Pendiente de respuesta",
      "Seguido", "Quitar de la aplicación", "Conectar cuenta", "Se requiere configuración del servidor",
      "Conexión al servidor no disponible", "Comprobando servidor", "El servidor de conexión de cuentas aún no está listo.",
      "Comprueba los permisos de la aplicación y la URL de retorno.",
      "Blanco y negro", "Activar tema en blanco y negro", "Cambiar al tema de color",
      "Activar/desactivar borradores automáticos de IA"
    ],
    it: [
      "Menu principale", "Panoramica", "Commenti", "Analisi", "Account", "Chi siamo", "Contatti",
      "Demo in diretta", "A colori", "Scegli la lingua", "Area demo DATAVEX",
      "Nessun account social connesso", "Informazioni sull’app", "La voce del tuo brand,",
      "tutto in un unico posto.", "Segui i commenti social e comprendine il sentiment.",
      "Intervallo di date", "Ultimi 2 mesi", "Ultimi 30 giorni", "Ultimi 7 giorni", "Statistiche riepilogative",
      "Mostra tutti i commenti", "Commenti totali", "rispetto al periodo precedente",
      "Mostra commenti positivi", "Commenti positivi", "Mostra commenti in attesa di risposta",
      "In attesa di risposta", "commenti", "aggiunti oggi", "Statistiche commenti",
      "Fonti dei commenti", "Distribuzione per piattaforma", "Tabella", "Scarica CSV",
      "Fai clic per filtrare per fonte", "9 fonti", "Andamento dei commenti",
      "Variazione nelle ultime 8 settimane", "rispetto al periodo precedente", "Commenti totali", "Sentiment positivo",
      "ANALISI RAPIDA", "Analizza un commento", "Incolla un commento e scopri subito il suo sentiment.",
      "Commento social da analizzare", "Analizza commento",
      "DALLA TUA COMMUNITY", "Commenti recenti", "Filtra commenti", "Tutti i commenti",
      "Positivo", "Negativo", "Neutro", "Filtra per piattaforma", "Tutte le piattaforme",
      "Cerca commenti...", "Risposte automatiche AI", "Esporta commenti visibili in CSV",
      "Visualizzazione commenti", "Schede", "Autore", "Piattaforma", "Commento", "Sentiment", "Stato",
      "Ora", "Azione", "Nessun commento corrisponde a questi filtri.", "Mostra altri commenti",
      "ACCOUNT SOCIAL", "Connessioni social",
      "Collega i tuoi account e raccogli i commenti in un unico flusso.",
      "In attesa di una connessione reale.",
      "Commenti e contatori mostrati sono dati demo. Configura API e autorizzazioni per le risposte automatiche.",
      "Non connesso", "Istruzioni di configurazione", "Flusso simulato · ultimo aggiornamento",
      "Metti in pausa", "Avvia flusso", "CHI SIAMO",
      "Trasformiamo le emozioni in dati e i dati in decisioni.",
      "DATAVEX aiuta i team di brand a monitorare i commenti, analizzare il sentiment e preparare risposte più rapidamente.",
      "Monitoraggio live", "Analisi multilingue del sentiment", "Un’unica dashboard", "Tutti i canali social",
      "CONTATTI", "Contatta il team DATAVEX",
      "Contattaci per soluzioni aziendali, demo e assistenza.",
      "Telefono", "Lunedì - venerdì, 09:00 - 18:00", "E-mail",
      "Partnership e richieste generali", "Indirizzo", "Istanbul, Turchia", "Nome completo",
      "Il tuo nome completo", "Come possiamo aiutarti?", "Invia messaggio",
      "Ascolta meglio il tuo brand.", "Dettagli del commento",
      "Crea bozza di risposta", "Condividi o copia commento",
      "Analisi del sentiment", "Positivo", "Negativo", "Neutro", "Visualizza commento",
      "Suggerisci risposta con AI", "Bozza di risposta", "Scrivi la tua risposta...",
      "Salva bozza", "Annulla", "Rispondi", "Dettagli", "In attesa di risposta",
      "Seguito", "Rimuovi dall’app", "Collega account", "Configurazione server necessaria",
      "Connessione al server non disponibile", "Verifica del server", "Il server di connessione account non è ancora pronto.",
      "Controlla i permessi dell’app e l’URL di callback.",
      "Bianco e nero", "Attiva il tema bianco e nero", "Torna al tema a colori",
      "Attiva/disattiva bozze automatiche AI"
    ],
    pt: [
      "Menu principal", "Visão geral", "Comentários", "Análises", "Contas", "Sobre nós", "Contato",
      "Demonstração ao vivo", "Colorido", "Escolher idioma", "Espaço de demonstração DATAVEX",
      "Nenhuma conta social conectada", "Sobre o aplicativo", "A voz da sua marca,",
      "em um só lugar.", "Acompanhe comentários nas redes sociais e entenda o sentimento.",
      "Período", "Últimos 2 meses", "Últimos 30 dias", "Últimos 7 dias", "Estatísticas resumidas",
      "Mostrar todos os comentários", "Total de comentários", "em comparação com o período anterior",
      "Mostrar comentários positivos", "Comentários positivos", "Mostrar comentários aguardando resposta",
      "Aguardando resposta", "comentários", "adicionados hoje", "Estatísticas de comentários",
      "Fontes de comentários", "Distribuição por plataforma", "Tabela", "Baixar CSV",
      "Clique para filtrar por fonte", "9 fontes", "Tendência dos comentários",
      "Variação nas últimas 8 semanas", "em comparação com o período anterior", "Total de comentários", "Sentimento positivo",
      "ANÁLISE RÁPIDA", "Analisar um comentário", "Cole um comentário e descubra o sentimento instantaneamente.",
      "Comentário de rede social para analisar", "Analisar comentário",
      "DA SUA COMUNIDADE", "Comentários recentes", "Filtrar comentários", "Todos os comentários",
      "Positivo", "Negativo", "Neutro", "Filtrar por plataforma", "Todas as plataformas",
      "Pesquisar comentários...", "Respostas automáticas com IA", "Exportar comentários visíveis para CSV",
      "Visualização de comentários", "Cartões", "Autor", "Plataforma", "Comentário", "Sentimento", "Status",
      "Horário", "Ação", "Nenhum comentário corresponde a estes filtros.", "Mostrar mais comentários",
      "CONTAS SOCIAIS", "Conexões de redes sociais",
      "Conecte suas contas e reúna os comentários em um único fluxo.",
      "Aguardando uma conexão real.",
      "Comentários e contadores exibidos são dados de demonstração. Configure APIs e permissões para respostas automáticas.",
      "Não conectado", "Instruções de configuração", "Fluxo simulado · última atualização",
      "Pausar fluxo", "Iniciar fluxo", "SOBRE NÓS",
      "Transformamos sentimentos em dados e dados em decisões.",
      "A DATAVEX ajuda equipes de marca a acompanhar comentários, analisar sentimentos e preparar respostas mais rapidamente.",
      "Monitoramento ao vivo", "Análise de sentimento multilíngue", "Um painel", "Todos os canais sociais",
      "CONTATO", "Fale com a equipe DATAVEX",
      "Entre em contato para soluções empresariais, demonstrações e suporte.",
      "Telefone", "Segunda a sexta, 9h às 18h", "E-mail",
      "Parcerias e consultas gerais", "Endereço", "Istambul, Turquia", "Nome completo",
      "Seu nome completo", "Como podemos ajudar?", "Enviar mensagem",
      "Ouça melhor a sua marca.", "Detalhes do comentário",
      "Criar rascunho de resposta", "Compartilhar ou copiar comentário",
      "Análise de sentimento", "Positivo", "Negativo", "Neutro", "Ver comentário",
      "Sugerir resposta com IA", "Rascunho de resposta", "Escreva sua resposta...",
      "Salvar rascunho", "Cancelar", "Responder", "Detalhes", "Aguardando resposta",
      "Acompanhado", "Remover do aplicativo", "Conectar conta", "Configuração do servidor necessária",
      "Conexão com o servidor indisponível", "Verificando servidor", "O servidor de conexão de contas ainda não está pronto.",
      "Verifique as permissões do aplicativo e a URL de retorno.",
      "Preto e branco", "Ativar tema preto e branco", "Voltar ao tema colorido",
      "Alternar rascunhos automáticos de resposta por IA"
    ],
    ar: [
      "القائمة الرئيسية", "نظرة عامة", "التعليقات", "التحليلات", "الحسابات", "من نحن", "اتصل بنا",
      "التجربة المباشرة", "ملون", "اختر اللغة", "مساحة DATAVEX التجريبية",
      "لا توجد حسابات اجتماعية متصلة", "حول التطبيق", "صوت علامتك التجارية،",
      "في مكان واحد.", "تابع تعليقات وسائل التواصل وافهم المشاعر.",
      "النطاق الزمني", "آخر شهرين", "آخر 30 يومًا", "آخر 7 أيام", "إحصاءات موجزة",
      "عرض جميع التعليقات", "إجمالي التعليقات", "مقارنة بالفترة السابقة",
      "عرض التعليقات الإيجابية", "التعليقات الإيجابية", "عرض التعليقات التي تنتظر ردًا",
      "بانتظار الرد", "تعليقات", "أضيفت اليوم", "إحصاءات التعليقات",
      "مصادر التعليقات", "التوزيع حسب المنصة", "جدول", "تنزيل CSV",
      "انقر للتصفية حسب المصدر", "9 مصادر", "اتجاه التعليقات",
      "التغيير خلال الأسابيع الثمانية الماضية", "مقارنة بالفترة السابقة", "إجمالي التعليقات", "مشاعر إيجابية",
      "تحليل سريع", "حلل تعليقًا", "الصق تعليقًا لاكتشاف مشاعره فورًا.",
      "تعليق وسائل التواصل للتحليل", "تحليل التعليق",
      "من مجتمعك", "أحدث التعليقات", "تصفية التعليقات", "كل التعليقات",
      "إيجابي", "سلبي", "محايد", "التصفية حسب المنصة", "كل المنصات",
      "ابحث في التعليقات...", "ردود الذكاء الاصطناعي التلقائية", "تصدير التعليقات الظاهرة إلى CSV",
      "عرض التعليقات", "بطاقات", "الكاتب", "المنصة", "التعليق", "المشاعر", "الحالة",
      "الوقت", "الإجراء", "لا توجد تعليقات تطابق عوامل التصفية.", "عرض المزيد من التعليقات",
      "الحسابات الاجتماعية", "اتصالات وسائل التواصل الاجتماعي",
      "اربط حساباتك واجمع التعليقات في موجز واحد.",
      "بانتظار ربط حساب حقيقي.",
      "التعليقات والعدادات المعروضة تجريبية. يلزم إعداد واجهات برمجة التطبيقات والأذونات للرد التلقائي.",
      "غير متصل", "تعليمات الإعداد", "تدفق تجريبي · آخر تحديث",
      "إيقاف مؤقت", "بدء التدفق", "من نحن",
      "نحوّل المشاعر إلى بيانات والبيانات إلى قرارات.",
      "تساعد DATAVEX فرق العلامات التجارية على متابعة التعليقات وتحليل المشاعر وإعداد الردود بسرعة أكبر.",
      "مراقبة مباشرة", "تحليل مشاعر متعدد اللغات", "لوحة واحدة", "كل القنوات الاجتماعية",
      "اتصل بنا", "تواصل مع فريق DATAVEX",
      "تواصل معنا للحلول المؤسسية والعروض التوضيحية والدعم.",
      "الهاتف", "من الاثنين إلى الجمعة، 09:00 - 18:00", "البريد الإلكتروني",
      "الشراكات والاستفسارات العامة", "العنوان", "إسطنبول، تركيا", "الاسم الكامل",
      "اسمك الكامل", "كيف يمكننا مساعدتك؟", "إرسال الرسالة",
      "استمع إلى علامتك التجارية بوضوح أكبر.", "تفاصيل التعليق",
      "إنشاء مسودة رد", "مشاركة التعليق أو نسخه",
      "تحليل المشاعر", "إيجابي", "سلبي", "محايد", "عرض التعليق",
      "اقتراح رد بالذكاء الاصطناعي", "مسودة الرد", "اكتب ردك...",
      "حفظ المسودة", "إلغاء", "رد", "تفاصيل", "بانتظار الرد",
      "تمت المتابعة", "إزالة من التطبيق", "ربط الحساب", "إعداد الخادم مطلوب",
      "اتصال الخادم غير متاح", "جارٍ التحقق من الخادم", "خادم ربط الحسابات غير جاهز بعد.",
      "تحقق من أذونات التطبيق وعنوان إعادة التوجيه.",
      "أبيض وأسود", "تفعيل السمة بالأبيض والأسود", "التبديل إلى السمة الملونة",
      "تفعيل أو إيقاف مسودات ردود الذكاء الاصطناعي التلقائية"
    ],
    ru: [
      "Главное меню", "Обзор", "Комментарии", "Аналитика", "Аккаунты", "О нас", "Контакты",
      "Демо-поток активен", "Цветная", "Выберите язык", "Демо-пространство DATAVEX",
      "Социальные аккаунты не подключены", "О приложении", "Голос вашего бренда,",
      "в одном месте.", "Следите за комментариями в соцсетях и анализируйте их тональность.",
      "Период", "Последние 2 месяца", "Последние 30 дней", "Последние 7 дней", "Сводная статистика",
      "Показать все комментарии", "Всего комментариев", "по сравнению с прошлым периодом",
      "Показать позитивные комментарии", "Позитивные комментарии", "Показать комментарии, ожидающие ответа",
      "Ожидают ответа", "комментариев", "добавлено сегодня", "Статистика комментариев",
      "Источники комментариев", "Распределение по платформам", "Таблица", "Скачать CSV",
      "Нажмите, чтобы отфильтровать по источнику", "9 источников", "Динамика комментариев",
      "Изменения за последние 8 недель", "по сравнению с прошлым периодом", "Всего комментариев", "Позитивная тональность",
      "БЫСТРЫЙ АНАЛИЗ", "Анализ комментария", "Вставьте комментарий, чтобы мгновенно определить его тональность.",
      "Комментарий из соцсетей для анализа", "Анализировать комментарий",
      "ОТ ВАШЕГО СООБЩЕСТВА", "Последние комментарии", "Фильтр комментариев", "Все комментарии",
      "Позитивные", "Негативные", "Нейтральные", "Фильтр по платформе", "Все платформы",
      "Поиск комментариев...", "Автоматические ответы ИИ", "Экспорт видимых комментариев в CSV",
      "Вид комментариев", "Карточки", "Автор", "Платформа", "Комментарий", "Тональность", "Статус",
      "Время", "Действие", "Нет комментариев, подходящих под фильтры.", "Показать больше комментариев",
      "СОЦИАЛЬНЫЕ АККАУНТЫ", "Подключения к соцсетям",
      "Подключите аккаунты и собирайте комментарии в одной ленте.",
      "Ожидание подключения реального аккаунта.",
      "Комментарии и счётчики являются демо-данными. Для автоответов настройте API и разрешения.",
      "Не подключено", "Инструкция по настройке", "Демо-поток · последнее обновление",
      "Приостановить поток", "Запустить поток", "О НАС",
      "Превращаем эмоции в данные, а данные — в решения.",
      "DATAVEX помогает командам брендов отслеживать комментарии, анализировать тональность и быстрее готовить ответы.",
      "Мониторинг в реальном времени", "Многоязычный анализ тональности", "Одна панель", "Все социальные каналы",
      "КОНТАКТЫ", "Свяжитесь с командой DATAVEX",
      "Свяжитесь с нами по вопросам решений для бизнеса, демонстраций и поддержки.",
      "Телефон", "Понедельник — пятница, 09:00–18:00", "Электронная почта",
      "Партнёрство и общие вопросы", "Адрес", "Стамбул, Турция", "Имя и фамилия",
      "Ваше имя и фамилия", "Чем мы можем помочь?", "Отправить сообщение",
      "Лучше понимайте голос своего бренда.", "Детали комментария",
      "Создать черновик ответа", "Поделиться или скопировать комментарий",
      "Анализ тональности", "Позитивная", "Негативная", "Нейтральная", "Просмотреть комментарий",
      "Предложить ответ с ИИ", "Черновик ответа", "Введите ответ...",
      "Сохранить черновик", "Отмена", "Ответить", "Подробнее", "Ожидает ответа",
      "Отслеживается", "Удалить из приложения", "Подключить аккаунт", "Требуется настройка сервера",
      "Сервер недоступен", "Проверка сервера", "Сервер подключения аккаунтов ещё не готов.",
      "Проверьте разрешения приложения и URL обратного вызова.",
      "Чёрно-белая", "Включить чёрно-белую тему", "Переключить на цветную тему",
      "Включить или отключить автоматические черновики ответов ИИ"
    ]
  };

  const sourceValues = new WeakMap();
  const dynamicCatalogs = {
    en: {
      "Analiz edilen yorum listeye eklendi.": "Analyzed comment added.",
      "Mesajınız e-posta uygulamanızda hazırlanıyor.": "Your message is being prepared in your email app.",
      "Yeni yoruma otomatik AI yanıt taslağı hazırlandı.": "An automatic AI reply draft is ready for the new comment.",
      "Yanıt taslağı bu tarayıcıya kaydedildi.": "Reply draft saved in this browser.",
      "Yorum panoya kopyalandı; istediğin yerde paylaşabilirsin.": "Comment copied. You can now share it anywhere.",
      "Yorum tekrar yanıt bekliyor olarak işaretlendi.": "Comment marked as awaiting a reply again.",
      "Yorum takip edildi olarak işaretlendi.": "Comment marked as followed.",
      "Siyah-beyaz tema etkinleşti.": "Black-and-white theme enabled.",
      "Renkli tema etkinleşti.": "Color theme enabled.",
      "Yeni yorumlara otomatik AI yanıt taslakları oluşturulacak.": "AI reply drafts will be created automatically for new comments.",
      "Otomatik AI yanıtları durduruldu.": "Automatic AI replies paused.",
      "Yapay zekâ taslağı için yalnızca yorum metni OpenAI API'sine gönderilir; sunucuda OPENAI_API_KEY gerekir. Öneriyi gözden geçirip düzenleyebilirsin; otomatik yayımlanmaz. Kaydettiğin taslak bu tarayıcıda saklanır.": "Only the comment text is sent to the OpenAI API to create an AI draft; OPENAI_API_KEY must be configured on the server. Review and edit the suggestion before use; it is not published automatically. Saved drafts stay in this browser."
    },
    de: {
      "Analiz edilen yorum listeye eklendi.": "Analysierter Kommentar hinzugefügt.",
      "Mesajınız e-posta uygulamanızda hazırlanıyor.": "Ihre Nachricht wird in Ihrer E-Mail-App vorbereitet.",
      "Yeni yoruma otomatik AI yanıt taslağı hazırlandı.": "Ein automatischer KI-Antwortentwurf für den neuen Kommentar ist bereit.",
      "Yanıt taslağı bu tarayıcıya kaydedildi.": "Antwortentwurf in diesem Browser gespeichert.",
      "Yorum panoya kopyalandı; istediğin yerde paylaşabilirsin.": "Kommentar kopiert. Sie können ihn jetzt teilen.",
      "Yorum tekrar yanıt bekliyor olarak işaretlendi.": "Kommentar wartet wieder auf eine Antwort.",
      "Yorum takip edildi olarak işaretlendi.": "Kommentar als beobachtet markiert.",
      "Siyah-beyaz tema etkinleşti.": "Schwarz-Weiß-Design aktiviert.",
      "Renkli tema etkinleşti.": "Farbdesign aktiviert.",
      "Yeni yorumlara otomatik AI yanıt taslakları oluşturulacak.": "Für neue Kommentare werden automatisch KI-Antwortentwürfe erstellt.",
      "Otomatik AI yanıtları durduruldu.": "Automatische KI-Antworten pausiert.",
      "Yapay zekâ taslağı için yalnızca yorum metni OpenAI API'sine gönderilir; sunucuda OPENAI_API_KEY gerekir. Öneriyi gözden geçirip düzenleyebilirsin; otomatik yayımlanmaz. Kaydettiğin taslak bu tarayıcıda saklanır.": "Für einen KI-Entwurf wird nur der Kommentartext an die OpenAI-API gesendet; OPENAI_API_KEY muss auf dem Server eingerichtet sein. Prüfen und bearbeiten Sie den Vorschlag; er wird nicht automatisch veröffentlicht. Gespeicherte Entwürfe bleiben in diesem Browser."
    },
    fr: {
      "Analiz edilen yorum listeye eklendi.": "Commentaire analysé ajouté.",
      "Mesajınız e-posta uygulamanızda hazırlanıyor.": "Votre message est préparé dans votre application de messagerie.",
      "Yeni yoruma otomatik AI yanıt taslağı hazırlandı.": "Un brouillon de réponse IA automatique est prêt pour le nouveau commentaire.",
      "Yanıt taslağı bu tarayıcıya kaydedildi.": "Brouillon de réponse enregistré dans ce navigateur.",
      "Yorum panoya kopyalandı; istediğin yerde paylaşabilirsin.": "Commentaire copié. Vous pouvez maintenant le partager.",
      "Yorum tekrar yanıt bekliyor olarak işaretlendi.": "Le commentaire est de nouveau marqué comme en attente de réponse.",
      "Yorum takip edildi olarak işaretlendi.": "Commentaire marqué comme suivi.",
      "Siyah-beyaz tema etkinleşti.": "Thème noir et blanc activé.",
      "Renkli tema etkinleşti.": "Thème couleur activé.",
      "Yeni yorumlara otomatik AI yanıt taslakları oluşturulacak.": "Des brouillons de réponse IA seront créés automatiquement pour les nouveaux commentaires.",
      "Otomatik AI yanıtları durduruldu.": "Réponses IA automatiques suspendues.",
      "Yapay zekâ taslağı için yalnızca yorum metni OpenAI API'sine gönderilir; sunucuda OPENAI_API_KEY gerekir. Öneriyi gözden geçirip düzenleyebilirsin; otomatik yayımlanmaz. Kaydettiğin taslak bu tarayıcıda saklanır.": "Seul le texte du commentaire est envoyé à l’API OpenAI pour créer un brouillon ; OPENAI_API_KEY doit être configurée sur le serveur. Vérifiez et modifiez la suggestion ; elle n’est pas publiée automatiquement. Les brouillons enregistrés restent dans ce navigateur."
    },
    es: {
      "Analiz edilen yorum listeye eklendi.": "Comentario analizado añadido.",
      "Mesajınız e-posta uygulamanızda hazırlanıyor.": "Tu mensaje se está preparando en tu aplicación de correo.",
      "Yeni yoruma otomatik AI yanıt taslağı hazırlandı.": "El borrador automático de respuesta con IA está listo para el nuevo comentario.",
      "Yanıt taslağı bu tarayıcıya kaydedildi.": "Borrador de respuesta guardado en este navegador.",
      "Yorum panoya kopyalandı; istediğin yerde paylaşabilirsin.": "Comentario copiado. Ya puedes compartirlo.",
      "Yorum tekrar yanıt bekliyor olarak işaretlendi.": "El comentario vuelve a estar pendiente de respuesta.",
      "Yorum takip edildi olarak işaretlendi.": "Comentario marcado como seguido.",
      "Siyah-beyaz tema etkinleşti.": "Tema en blanco y negro activado.",
      "Renkli tema etkinleşti.": "Tema de color activado.",
      "Yeni yorumlara otomatik AI yanıt taslakları oluşturulacak.": "Se crearán automáticamente borradores de respuesta con IA para los nuevos comentarios.",
      "Otomatik AI yanıtları durduruldu.": "Respuestas automáticas con IA pausadas.",
      "Yapay zekâ taslağı için yalnızca yorum metni OpenAI API'sine gönderilir; sunucuda OPENAI_API_KEY gerekir. Öneriyi gözden geçirip düzenleyebilirsin; otomatik yayımlanmaz. Kaydettiğin taslak bu tarayıcıda saklanır.": "Solo se envía el texto del comentario a la API de OpenAI para crear un borrador; OPENAI_API_KEY debe configurarse en el servidor. Revisa y edita la sugerencia; no se publica automáticamente. Los borradores guardados permanecen en este navegador."
    },
    it: {
      "Analiz edilen yorum listeye eklendi.": "Commento analizzato aggiunto.",
      "Mesajınız e-posta uygulamanızda hazırlanıyor.": "Il messaggio viene preparato nell’app di posta.",
      "Yeni yoruma otomatik AI yanıt taslağı hazırlandı.": "È pronta una bozza di risposta AI automatica per il nuovo commento.",
      "Yanıt taslağı bu tarayıcıya kaydedildi.": "Bozza di risposta salvata in questo browser.",
      "Yorum panoya kopyalandı; istediğin yerde paylaşabilirsin.": "Commento copiato. Ora puoi condividerlo.",
      "Yorum tekrar yanıt bekliyor olarak işaretlendi.": "Il commento è di nuovo in attesa di risposta.",
      "Yorum takip edildi olarak işaretlendi.": "Commento contrassegnato come seguito.",
      "Siyah-beyaz tema etkinleşti.": "Tema bianco e nero attivato.",
      "Renkli tema etkinleşti.": "Tema a colori attivato.",
      "Yeni yorumlara otomatik AI yanıt taslakları oluşturulacak.": "Verranno create automaticamente bozze AI per i nuovi commenti.",
      "Otomatik AI yanıtları durduruldu.": "Risposte automatiche AI sospese.",
      "Yapay zekâ taslağı için yalnızca yorum metni OpenAI API'sine gönderilir; sunucuda OPENAI_API_KEY gerekir. Öneriyi gözden geçirip düzenleyebilirsin; otomatik yayımlanmaz. Kaydettiğin taslak bu tarayıcıda saklanır.": "Per creare una bozza AI viene inviato all’API OpenAI solo il testo del commento; OPENAI_API_KEY deve essere configurata sul server. Controlla e modifica il suggerimento: non viene pubblicato automaticamente. Le bozze salvate restano in questo browser."
    },
    pt: {
      "Analiz edilen yorum listeye eklendi.": "Comentário analisado adicionado.",
      "Mesajınız e-posta uygulamanızda hazırlanıyor.": "Sua mensagem está sendo preparada no aplicativo de e-mail.",
      "Yeni yoruma otomatik AI yanıt taslağı hazırlandı.": "Um rascunho automático de resposta por IA está pronto para o novo comentário.",
      "Yanıt taslağı bu tarayıcıya kaydedildi.": "Rascunho de resposta salvo neste navegador.",
      "Yorum panoya kopyalandı; istediğin yerde paylaşabilirsin.": "Comentário copiado. Agora você pode compartilhá-lo.",
      "Yorum tekrar yanıt bekliyor olarak işaretlendi.": "O comentário voltou a ficar aguardando resposta.",
      "Yorum takip edildi olarak işaretlendi.": "Comentário marcado como acompanhado.",
      "Siyah-beyaz tema etkinleşti.": "Tema preto e branco ativado.",
      "Renkli tema etkinleşti.": "Tema colorido ativado.",
      "Yeni yorumlara otomatik AI yanıt taslakları oluşturulacak.": "Rascunhos de resposta por IA serão criados automaticamente para novos comentários.",
      "Otomatik AI yanıtları durduruldu.": "Respostas automáticas por IA pausadas.",
      "Yapay zekâ taslağı için yalnızca yorum metni OpenAI API'sine gönderilir; sunucuda OPENAI_API_KEY gerekir. Öneriyi gözden geçirip düzenleyebilirsin; otomatik yayımlanmaz. Kaydettiğin taslak bu tarayıcıda saklanır.": "Somente o texto do comentário é enviado à API da OpenAI para criar um rascunho; OPENAI_API_KEY deve ser configurada no servidor. Revise e edite a sugestão; ela não é publicada automaticamente. Os rascunhos salvos ficam neste navegador."
    },
    ar: {
      "Analiz edilen yorum listeye eklendi.": "تمت إضافة التعليق الذي تم تحليله.",
      "Mesajınız e-posta uygulamanızda hazırlanıyor.": "يجري إعداد رسالتك في تطبيق البريد الإلكتروني.",
      "Yeni yoruma otomatik AI yanıt taslağı hazırlandı.": "تم إعداد مسودة رد تلقائي بالذكاء الاصطناعي للتعليق الجديد.",
      "Yanıt taslağı bu tarayıcıya kaydedildi.": "تم حفظ مسودة الرد في هذا المتصفح.",
      "Yorum panoya kopyalandı; istediğin yerde paylaşabilirsin.": "تم نسخ التعليق. يمكنك مشاركته الآن.",
      "Yorum tekrar yanıt bekliyor olarak işaretlendi.": "تم وضع علامة انتظار الرد على التعليق مرة أخرى.",
      "Yorum takip edildi olarak işaretlendi.": "تم وضع علامة متابعة على التعليق.",
      "Siyah-beyaz tema etkinleşti.": "تم تفعيل السمة بالأبيض والأسود.",
      "Renkli tema etkinleşti.": "تم تفعيل السمة الملونة.",
      "Yeni yorumlara otomatik AI yanıt taslakları oluşturulacak.": "سيتم إنشاء مسودات ردود تلقائية بالذكاء الاصطناعي للتعليقات الجديدة.",
      "Otomatik AI yanıtları durduruldu.": "تم إيقاف الردود التلقائية بالذكاء الاصطناعي مؤقتًا.",
      "Yapay zekâ taslağı için yalnızca yorum metni OpenAI API'sine gönderilir; sunucuda OPENAI_API_KEY gerekir. Öneriyi gözden geçirip düzenleyebilirsin; otomatik yayımlanmaz. Kaydettiğin taslak bu tarayıcıda saklanır.": "يُرسل نص التعليق فقط إلى واجهة OpenAI لإنشاء مسودة؛ يجب إعداد OPENAI_API_KEY على الخادم. راجع الاقتراح وعدّله؛ لن يتم نشره تلقائيًا. تُحفظ المسودات في هذا المتصفح."
    },
    ru: {
      "Analiz edilen yorum listeye eklendi.": "Анализированный комментарий добавлен.",
      "Mesajınız e-posta uygulamanızda hazırlanıyor.": "Сообщение готовится в почтовом приложении.",
      "Yeni yoruma otomatik AI yanıt taslağı hazırlandı.": "Готов автоматический черновик ответа ИИ на новый комментарий.",
      "Yanıt taslağı bu tarayıcıya kaydedildi.": "Черновик ответа сохранён в этом браузере.",
      "Yorum panoya kopyalandı; istediğin yerde paylaşabilirsin.": "Комментарий скопирован. Теперь им можно поделиться.",
      "Yorum tekrar yanıt bekliyor olarak işaretlendi.": "Комментарий снова отмечен как ожидающий ответа.",
      "Yorum takip edildi olarak işaretlendi.": "Комментарий отмечен как отслеживаемый.",
      "Siyah-beyaz tema etkinleşti.": "Чёрно-белая тема включена.",
      "Renkli tema etkinleşti.": "Цветная тема включена.",
      "Yeni yorumlara otomatik AI yanıt taslakları oluşturulacak.": "Для новых комментариев будут автоматически создаваться черновики ответов ИИ.",
      "Otomatik AI yanıtları durduruldu.": "Автоматические ответы ИИ приостановлены.",
      "Yapay zekâ taslağı için yalnızca yorum metni OpenAI API'sine gönderilir; sunucuda OPENAI_API_KEY gerekir. Öneriyi gözden geçirip düzenleyebilirsin; otomatik yayımlanmaz. Kaydettiğin taslak bu tarayıcıda saklanır.": "Для создания черновика в OpenAI API отправляется только текст комментария; на сервере необходимо настроить OPENAI_API_KEY. Проверьте и отредактируйте предложение — оно не публикуется автоматически. Черновики хранятся в этом браузере."
    }
  };
  const reverseCatalogs = Object.fromEntries(Object.entries(catalogs).map(([language, values]) => [
    language,
    new Map(values.map((value, index) => [value, keys[index]]))
  ]));
  const dictionaries = Object.fromEntries(Object.entries(catalogs).map(([language, values]) => [
    language,
    new Map(keys.map((key, index) => [key, values[index]]))
  ]));
  Object.entries(dynamicCatalogs).forEach(([language, entries]) => {
    Object.entries(entries).forEach(([source, translated]) => {
      dictionaries[language].set(source, translated);
      reverseCatalogs[language].set(translated, source);
    });
  });
  const supported = new Set(["tr", ...Object.keys(catalogs)]);
  const attributeKeys = ["aria-label", "title", "placeholder"];
  const languageSelect = document.querySelector("#language-select");
  let current = "tr";
  let applying = false;

  function normalize(value) {
    return value.replace(/\s+/g, " ").trim();
  }

  function rememberSource(node, currentValue, oldValue) {
    if (sourceValues.has(node)) {
      if (oldValue !== undefined) {
        const oldNormalized = normalize(oldValue);
        const priorSource = reverseCatalogs[current]?.get(oldNormalized);
        const newNormalized = normalize(currentValue);
        if (dictionaries[current]?.has(newNormalized) || newNormalized === priorSource) {
          sourceValues.set(node, newNormalized);
        } else if (priorSource) {
          sourceValues.set(node, priorSource);
        }
      }
      return sourceValues.get(node);
    }

    const normalized = normalize(currentValue);
    const source = reverseCatalogs[current]?.get(normalized) || normalized;
    sourceValues.set(node, source);
    return source;
  }

  function translateTextNode(node, oldValue) {
    if (applying || !node || !node.nodeValue || !node.parentElement) return;
    if (node.parentElement.closest("script, style, svg, [data-no-translate]")) return;
    const source = rememberSource(node, node.nodeValue, oldValue);
    const translated = current === "tr" ? source : dictionaries[current]?.get(source) || source;
    if (node.nodeValue === translated) return;
    const leading = node.nodeValue.match(/^\s*/)?.[0] || "";
    const trailing = node.nodeValue.match(/\s*$/)?.[0] || "";
    applying = true;
    node.nodeValue = `${leading}${translated}${trailing}`;
    applying = false;
  }

  function translateElement(element) {
    if (!(element instanceof Element)) return;
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) translateTextNode(walker.currentNode);
    if (element.matches("[placeholder], [title], [aria-label]")) translateAttributes(element);
    element.querySelectorAll("[placeholder], [title], [aria-label]").forEach(translateAttributes);
  }

  function translateAttributes(element) {
    attributeKeys.forEach((attribute) => {
      const sourceAttribute = `data-i18n-source-${attribute}`;
      const existingSource = element.getAttribute(sourceAttribute);
      const rawValue = element.getAttribute(attribute);
      if (existingSource === null && rawValue !== null) {
        const source = reverseCatalogs[current]?.get(normalize(rawValue)) || normalize(rawValue);
        element.setAttribute(sourceAttribute, source);
      }
      const source = element.getAttribute(sourceAttribute);
      if (source !== null) {
        element.setAttribute(attribute, current === "tr" ? source : dictionaries[current]?.get(source) || source);
      }
    });
  }

  function setLanguage(language) {
    current = supported.has(language) ? language : "tr";
    document.documentElement.lang = current;
    document.documentElement.dir = current === "ar" ? "rtl" : "ltr";
    const titles = {
      tr: "DATAVEX | Yorum Analizi",
      en: "DATAVEX | Comment Analysis",
      de: "DATAVEX | Kommentar-Analyse",
      fr: "DATAVEX | Analyse des commentaires",
      es: "DATAVEX | Análisis de comentarios",
      it: "DATAVEX | Analisi dei commenti",
      pt: "DATAVEX | Análise de comentários",
      ar: "DATAVEX | تحليل التعليقات",
      ru: "DATAVEX | Анализ комментариев"
    };
    document.title = titles[current];
    if (languageSelect) languageSelect.value = current;
    try {
      localStorage.setItem("datavex-language", current);
    } catch (error) {
      console.warn("Could not save language preference:", error.message);
    }
    translateElement(document.body);
  }

  languageSelect?.addEventListener("change", () => setLanguage(languageSelect.value));

  const observer = new MutationObserver((mutations) => {
    if (applying) return;
    mutations.forEach((mutation) => {
      if (mutation.type === "characterData") {
        translateTextNode(mutation.target, mutation.oldValue);
        return;
      }
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) translateTextNode(node);
        else translateElement(node);
      });
    });
  });
  observer.observe(document.body, { childList: true, characterData: true, characterDataOldValue: true, subtree: true });

  let savedLanguage = "tr";
  try {
    savedLanguage = localStorage.getItem("datavex-language") || "tr";
  } catch (error) {
    console.warn("Could not load language preference:", error.message);
  }
  setLanguage(savedLanguage);
})();
