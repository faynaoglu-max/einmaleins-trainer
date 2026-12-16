RECHEN-ABENTEUER 8.1 - FIREBASE

Alle sechs Dateien in das Hauptverzeichnis des GitHub-Pages-Repositories hochladen und bestehende Dateien ersetzen.

Neu: Cloud-Speicherstatus auf dem Ergebnisbildschirm, konkrete Fehlercodes, Versionsnummer auf Startbildschirm. Firebase-Speicherung nach Trainingsabschluss. Offline-Ergebnisse werden lokal vorgemerkt und bei Verbindung erneut versucht.

Funktionen: Multiplikation, Division, Division mit Rest, Addition, Subtraktion, zwei gemischte Modi; 10/20/30/40/50 Aufgaben; vier Antwortoptionen oder eigenes Zahlenfeld; drei Herz-Versuche; Wiederholung falsch beantworteter Aufgaben.

Firebase: Authentication E-Mail/Passwort, Firestore users/{uid}/trainings/{sessionId}; Firestore Rules müssen pro UID Zugriff begrenzen.

Test: Anmelden, 10 Aufgaben abschließen, Cloud-Status prüfen, Firestore-Konsole > (default) > users > UID > trainings.

Hinweis: Eine Unterkollektion kann existieren, obwohl das Eltern-Dokument users/{uid} nicht explizit angelegt wurde.

Cloud-Funktionen brauchen bei erstmaligem Laden eine Internetverbindung. Bei Löschung von Website-Daten können noch nicht synchronisierte Ergebnisse verloren gehen.
