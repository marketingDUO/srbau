# SR Bau GmbH – Website

Statische Unternehmenswebsite für SR Bau GmbH. Die veröffentlichungsfertigen Dateien liegen in `dist/`.

## Inhalte pflegen

`service_content.py` enthält die Leistungsseiten. `build.py` erzeugt die HTML-Seiten und die Sitemap:

```bash
python build.py
```

Der GitHub-Workflow `.github/workflows/deploy.yml` überträgt bei einem Push auf `main` den Inhalt von `dist/` per SFTP zu Hetzner und liest alle Dateien zur SHA-256-Prüfung zurück. Dafür benötigt das Repository die GitHub-Secrets `HETZNER_HOST`, `HETZNER_USER` und `HETZNER_PASSWORD`. Ohne Zielpfad wird wie bei den anderen Projekten das SFTP-Startverzeichnis (`.`) verwendet. Optional kann ein anderer Website-Pfad über `HETZNER_TARGET`, `HETZNER_PATH`, `HETZNER_REMOTE_DIR` oder `HETZNER_TARGET_DIR` gesetzt werden. `HETZNER_PORT` ist optional; Standard ist 22. Ein bestehender fremder Webauftritt oder eine PHP-Installation wird nicht überschrieben.
