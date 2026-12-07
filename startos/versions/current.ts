import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.21.6:0',
  releaseNotes: {
    en_US: `Updated multi-scrobbler to 0.21.6, a maintenance release. Subsonic sources (including Navidrome) now record each artist separately instead of combining them into one name, the Discord client can choose which details it shows on the top line, and fixes are included for Apple Music, Deezer, ListenBrainz and sources that start after signing in.`,
    es_ES: `multi-scrobbler actualizado a la versión 0.21.6, una versión de mantenimiento. Las fuentes Subsonic (incluido Navidrome) registran ahora cada artista por separado en lugar de combinarlos en un solo nombre, el cliente de Discord puede elegir qué detalles muestra en la línea superior, y se incluyen correcciones para Apple Music, Deezer, ListenBrainz y las fuentes que se inician tras iniciar sesión.`,
    de_DE: `multi-scrobbler auf 0.21.6 aktualisiert, ein Wartungsrelease. Subsonic-Quellen (einschließlich Navidrome) erfassen jetzt jeden Künstler einzeln, statt sie zu einem Namen zusammenzufassen, der Discord-Client kann wählen, welche Angaben er in der obersten Zeile zeigt, und das Update enthält Korrekturen für Apple Music, Deezer, ListenBrainz und Quellen, die nach der Anmeldung starten.`,
    pl_PL: `Zaktualizowano multi-scrobbler do wersji 0.21.6 — wydanie konserwacyjne. Źródła Subsonic (w tym Navidrome) zapisują teraz każdego wykonawcę osobno zamiast łączyć ich w jedną nazwę, klient Discord może wybrać, jakie informacje pokazuje w górnym wierszu, a wydanie zawiera poprawki dla Apple Music, Deezer, ListenBrainz oraz źródeł uruchamianych po zalogowaniu.`,
    fr_FR: `multi-scrobbler est passé à la version 0.21.6, une version de maintenance. Les sources Subsonic (dont Navidrome) enregistrent désormais chaque artiste séparément au lieu de les fusionner en un seul nom, le client Discord peut choisir les informations affichées sur la ligne du haut, et des correctifs pour Apple Music, Deezer, ListenBrainz et les sources qui démarrent après la connexion sont inclus.`,
  },
  migrations: {
    // Upstream 0.21.3 migrates its database on first start, with no down
    // path.
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
