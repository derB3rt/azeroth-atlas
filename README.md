# Azeroth Atlas · WoW Forever Companion

A compact German-language fan companion for WoW Forever with builds and talent progressions, multiple characters, loot wishlists, dungeon and farming recommendations, and a session planner.

**Live site:** https://derb3rt.github.io/azeroth-atlas/

## Features · Companion 2.2 (2026-11-28)

- **Build library + talents:** 9 classes, updated Cat/Heal Feral/Restoration 0/32/19 as preferred druid build, with Balance/Restoration 15/0/36 retained as an option, level slider, offline Forever talent snapshots and optional updated community talent data.
- **Character manager:** multiple profiles, separate levels, factions, builds, personal notes, manual talents, equipment text fields and loot wishlists.
- **Smart Loot Advisor:** curated dungeon drops with per-role and level heuristics, wishlist, obtained progress, source labels and manual equipment tracking.
- **Dungeon Companion:** dungeon selection with level and faction filtering, entrance and quest hints where documented, boss-level loot grouping and wishlist interaction.
- **Interactive farming map:** clickable schematic zone markers on Eastern Kingdoms / Kalimdor, level/material filters and a link to schedule a farm into the session planner.
- **Build comparison:** compare two builds of the same class, their level-scaled talent distribution and editorial solo/dungeon rotations, stat priority and professions.
- **Session planner:** 15–120 minute flexible plans for XP, loot, dungeons or gold with checkable steps and per-character progress.
- **Local backup:** the original JSON backup now includes new profiles and is compatible with previous backups (schema 1).

## How it works

Static site: `index.html`, `assets/features.js`, `assets/features.css`, `assets/layout.js` and `assets/layout.css`. No framework, installation, account, API key, analytics or backend.

Azeroth Atlas stores user data only in browser `localStorage` with two separate keys:
- `azeroth-atlas-v1` for the original app state and historical build presets
- `azeroth-atlas-companion-v2` for profiles and new functions

**Privacy:** There is no cross-device synchronization. To move between devices, use the JSON backup under **Mein Charakter → Notizen & Backup**. Browser storage can be cleared by browser maintenance.

## Source quality and boundaries

The curated loot index is a **shortlist**, not a complete item database. There are no independently measured item DPS values, drop rates or Gold/hour estimates. Score labels use *heuristics only*: role fit, distance to character level and dataset source.

- "Forever-Community" means a Community guide or beta dataset associates the item with Forever; verify details against your current in-game Dungeon Journal and tooltip.
- "Classic-Referenz" means the item and/or drop source may have changed on Forever and is **not confirmed**.
- Schematic farming pins are approximate **zone positions**, not spawn coordinates or navigable GPS routes.
- Level-scaled talent allocations derive from community level-60 presets and a planner heuristic; they are not simulator rankings.
- All advice is contextual and may change with hotfixes. No live game-character data is fetched.

Public sources consulted 2026-11-14:

- [Eternadex WoW Forever database](https://eternadex.com/en/datenbank/) — publicly described as client build **1.60.1.70938, 2026-11-13**. Links to item details and upgrade finder; no undocumented API use.
- [Foreveroth dungeon loot](https://foreveroth.com/en/donjons/) — boss/item listings, including early Forever dungeons.
- [Wowhead Ruins of Lordaeron walkthrough](https://www.wowhead.com/news/the-ruins-of-lordaeron-new-dungeon-walkthrough-for-wow-forever-383021) — beta quest and dungeon orientation.
- [Mobalytics Hall of Thanes guide](https://mobalytics.gg/wow-forever/dungeons/the-hall-of-thanes-dungeon-guide).
- [forever-xp community talent snapshots](https://github.com/Jweyant/forever-xp) — offline talent snapshot in the base app is version 1.60.1.70888; the base app also attempts to load the repository's latest available talent JSON at runtime.

This is an independent fan project, not affiliated with Blizzard Entertainment.

## GitHub Pages

Publish from **main / (root)** under `Settings → Pages → Build and deployment`. Main entrypoint is `index.html`.

## Testing

Validated in headless Chromium on 2026-11-14 with offline resources and an isolated localStorage shim:

1. All twelve page tabs render without JavaScript exceptions.
2. Create a second character, switch profiles, change levels and retain independent loot wishlists/equipment on reload.
3. Cross-class talent and comparison screens render for all nine classes.
4. Dungeons show tracked bosses/loot; all filters and farming map markers work.
5. Session planner sums exactly to selected time budgets, does not schedule full dungeons for 15/30-minute sessions, and persists completed steps.
6. Mobile viewport 390px renders map without document-wide horizontal overflow.

These are browser smoke tests, not a full in-game verification of WoW Forever drops, skills, or hotfixes.

## Neues Layout (2.2) · Hochkant-Optimierung

Fünf Hauptbereiche ersetzen die frühere Tab-Leiste mit 13 Menüpunkten:

1. **Start** – persönlicher Überblick und Druiden-Heiler-Empfehlung
2. **Builds & Talente** – Builds, Talentplan und Vergleich
3. **Dungeons & Loot** – Loot Advisor, Bossguides und Dungeonliste
4. **Farmen & Planen** – Farmkarte, Spots und Sessionplaner
5. **Mein Charakter** – Profile sowie Notizen und Backup

Der große Hero-Bereich wurde kompakter; Unterbereiche erscheinen erst nach Auswahl des Hauptbereichs. Auf schmalen/hochkant orientierten Bildschirmen bricht die Hauptnavigation automatisch in zwei oder drei Spalten um. Die neue Hauptempfehlung für den Druiden ist **Feral / Restoration 0/32/19** mit Natural Instinct 2/2 (früh um Level 31–32), Shifting Power um Level 40 und Swiftmend auf Level 60. Der vorherige Feral / Heal Hybrid 9/32/10 wurde überarbeitet; der **Balance / Restoration 15/0/36** bleibt als Alternative verfügbar.

**Entfernt:** Der Berufe-Levelguide (1–300) und die entsprechenden sichtbaren Bedienelemente. Bestehende gespeicherte Berufe-Planstände in `azeroth-atlas-companion-v2` werden **bewusst nicht gelöscht**; ein früheres Backup oder Git-Revisionsstand kann sie wieder nutzbar machen. Das JSON-Backup exportiert weiterhin den gespeicherten Datenbestand.

**Talentquelle und Einschränkung:** Die 15/0/36-Verteilung wurde anhand der [Forever-Talentdaten von forever-xp](https://github.com/Jweyant/forever-xp) auf Voraussetzungen und 51 Punkte geprüft. Die Verteilung ist ein persönlicher Level-/Dungeon-Kompromiss, kein als optimal belegtes Raid- oder DPS-Benchmark-Ergebnis. Grundlage für Heiler-Builds: [Wowhead Restoration Healer Leveling](https://www.wowhead.com/forever/guide/classes/druid/restoration/healer-leveling-tips) und [Method Restoration Druid](https://www.method.gg/wow-forever/class-guides/restoration-druid/talents).

**Technische Prüfungen, 28.11.2026:** JavaScript-Syntax der drei Skripte, Navigation und deren Asset-Reihenfolge, Erhalt beider Druiden-Builds, Entfernung der Berufs-Navigation, Erhalt der lokalen Speicher-Schlüssel sowie Talentbaum-Validierung. Ein vollständiger erneuter Browser-/Gerätetest der Version 2.2 wurde nicht durchgeführt.

## November 2026 · Heal-Katze neu ausgerichtet

- **Aktiver persönlicher Druiden-Build:** Feral / Restoration **0/32/19**, anstelle der früheren 9/32/10-Punkteverteilung. Die Kennung `my-druid` bleibt gleich, wodurch vorhandene Charakterreferenzen, Favoriten und Notizen erhalten bleiben.
- **Feral 32:** Ferocity 5, Furor 3, Feral Swiftness 2, Shredding Attacks 2, Savage Fury 2, Feral Charge 1, Sharpened Claws 2, Predatory Strikes 3, Predatory Discipline 1, Blood Frenzy 2, Leader of the Pack 1, Natural Instinct 2, Rend and Tear 5, Shifting Power 1.
- **Restoration 19:** Heart of the Wild 5, Naturalist 5, Reflection 3, Gift of Nature 5, Swiftmend 1.
- Der automatische Levelplan erreicht Natural Instinct 2/2 auf Level 32, Shifting Power auf 40 und Swiftmend auf 60. Somit ist der Build hauptsächlich für schnelles Solo-Leveln mit gelegentlichem Dungeon-Healing gedacht und nicht mit einem voll spezialisierten Resto-Template gleichzusetzen.
- Das neue Ziel wurde mit dem aktuellen Talentbaum der Community-Datenbank [Jweyant/forever-xp](https://github.com/Jweyant/forever-xp/blob/main/gamedata/talents.json) gegen alle Zeilen- und Vorgängervoraussetzungen geprüft. Der Effekt von Natural Instinct 2/2 ist +20 % kritischer Melee-Schadensbonus sowie +Healing in Höhe von 25 % Intelligenz.
- Bestehende manuell vergebene Talentpunkte bleiben gespeichert; der automatische Plan wird aus der neuen Zielverteilung neu berechnet. Bereits gewählte persönliche Builds werden nicht ungefragt überschrieben.

## Hunter Solo-Leveling (28.11.2026)

- **Persönlicher Build:** `my-hunter` – Beast Mastery / Marksmanship **35/16/0**. Er erscheint unter **Builds & Talente**, und neue Hunter-Charaktere erhalten ihn als vorausgewählten Build. Bestehende Charakterprofile werden nicht überschrieben.
- **Talentreihenfolge:** Deadly Aspects 5/5 (10–14), Endurance Training 5/5 (15–19), Pathfinding 2/2 (20–21), Bestial Swiftness (22), Summon Hawk (25), Intimidation (36), Bestial Wrath (40). Danach Marksmanship für Lethal Attacks, Hawk Eye, Careful Aim und Efficiency; abschließend BM Frenzy und Bestial Discipline.
- **Endstand BM:** Deadly Aspects 5, Endurance Training 5, Pathfinding 2, Bestial Swiftness 1, Summon Hawk 1, Unleashed Fury 5, Focused Fire 2, Ferocity 5, Intimidation 1, Bestial Wrath 1, Frenzy 5, Bestial Discipline 2.
- **Endstand MM:** Lethal Attacks 5, Hawk Eye 3, Careful Aim 5, Efficiency 3.
- **Pet-Tipps:** Cat für Single Target, Owl/Bird für mehrere Gegner, Boar als frühes komfortables Level-Pet. Growl in Dungeons deaktivieren. Hunter-Pet erst ab Level 10 nach der entsprechenden Klassenquest.
- **Datenbasis:** `gamedata/talents.json` aus [Jweyant/forever-xp](https://github.com/Jweyant/forever-xp), Community-Vorlagen und November-2026-Leveling-Guides. Jeder der 51 Talentpunkte wurde gegen Baumtiefen und Abhängigkeiten geprüft. Das ist eine praktische Solo-Leveling-Empfehlung, keine unabhängig verifizierte weltweite Meta- oder Speedrun-Rangliste.
