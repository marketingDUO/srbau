# SR Bau GmbH – Website

Statische Unternehmenswebsite für SR Bau GmbH. Die veröffentlichungsfertigen Dateien liegen in `dist/`.

## Inhalte pflegen

`service_content.py` enthält die Leistungsseiten. `build.py` erzeugt die HTML-Seiten und die Sitemap:

```bash
python build.py
```

Der GitHub-Workflow `.github/workflows/deploy.yml` überträgt bei einem Push auf `main` den Inhalt von `dist/` per SFTP zu Hetzner und liest alle Dateien zur SHA-256-Prüfung zurück. Dafür benötigt das Repository die GitHub-Secrets `HETZNER_HOST`, `HETZNER_USER`, `HETZNER_PASSWORD` und `HETZNER_TARGET` (Website-Pfad auf dem Server). Für den Zielpfad werden auch `HETZNER_PATH`, `HETZNER_REMOTE_DIR` und `HETZNER_TARGET_DIR` akzeptiert. `HETZNER_PORT` ist optional; Standard ist 22. Das Ziel muss vor dem Upload existieren. Ein bestehender fremder Webauftritt oder eine PHP-Installation wird nicht überschrieben.
