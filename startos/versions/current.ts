import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.21.6:1',
  releaseNotes: {
    en_US:
      'Stopping multi-scrobbler no longer waits for a health check that is still running.',
    es_ES:
      'Detener multi-scrobbler ya no espera a que termine una comprobación de estado en curso.',
    de_DE:
      'Das Stoppen von multi-scrobbler wartet nicht mehr auf eine noch laufende Zustandsprüfung.',
    pl_PL:
      'Zatrzymanie multi-scrobblera nie czeka już na trwające sprawdzenie stanu.',
    fr_FR:
      'L’arrêt de multi-scrobbler n’attend plus la fin d’une vérification d’état en cours.',
  },
  migrations: {
    // Upstream 0.21.3 migrates its database on first start, with no down
    // path.
    up: async ({ effects }) => {},
    down: IMPOSSIBLE,
  },
})
