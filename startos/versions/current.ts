import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.21.7:0',
  releaseNotes: {
    en_US:
      'Updates multi-scrobbler to 0.21.7, which can import scrobbles from Koito and ListenBrainz, including their export files, and fixes several Chromecast, ListenBrainz and teal.fm bugs.',
    es_ES:
      'Actualiza multi-scrobbler a 0.21.7, que puede importar scrobbles desde Koito y ListenBrainz, incluidos sus archivos de exportación, y corrige varios errores de Chromecast, ListenBrainz y teal.fm.',
    de_DE:
      'Aktualisiert multi-scrobbler auf 0.21.7. Scrobbles lassen sich jetzt aus Koito und ListenBrainz importieren, auch aus deren Exportdateien; mehrere Fehler bei Chromecast, ListenBrainz und teal.fm sind behoben.',
    pl_PL:
      'Aktualizuje multi-scrobblera do wersji 0.21.7, która importuje scrobble z Koito i ListenBrainz, także z ich plików eksportu, oraz naprawia kilka błędów Chromecasta, ListenBrainz i teal.fm.',
    fr_FR:
      'Met à jour multi-scrobbler vers 0.21.7, qui peut importer des scrobbles depuis Koito et ListenBrainz, y compris leurs fichiers d’export, et corrige plusieurs bugs liés à Chromecast, ListenBrainz et teal.fm.',
  },
  migrations: {
    // Upstream 0.21.3 migrates its database on first start, with no down
    // path.
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
