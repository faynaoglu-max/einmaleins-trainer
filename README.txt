RECHEN-ABENTEUER V8 MIT FIREBASE

1. Alle sechs Dateien in das GitHub-Pages-Repository (Hauptverzeichnis) hochladen.
2. Firebase Authentication: E-Mail/Passwort aktivieren.
3. Firestore Rules: nur request.auth.uid == userId unter users/{userId}/trainings erlauben.
4. In Safari öffnen und Konto erstellen oder anmelden.
5. Training abschließen: Ergebnis wird in Firestore unter users/{uid}/trainings geschrieben.
6. Offline: bei bestehender Anmeldung lokal vorgemerkt und beim nächsten Online-Start synchronisiert.

ACHTUNG: Die App lädt Firebase-SDK-Module über gstatic.com. Erstmalige Nutzung braucht Internet.
Die lokale Offline-Vormerkung ist keine Garantie bei Löschen der Browserdaten oder Geräteverlust.
Die alte V7-Trainingshistorie wird nicht automatisch in die Cloud migriert.
Für echte Kinderkonten: Datenschutz, Einwilligung und altersgerechte Authentifizierung prüfen.
