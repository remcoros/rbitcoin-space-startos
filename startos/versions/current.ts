import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.6.0:0',
  releaseNotes: {
    en_US:
      'Requires rbitcoin Testnet5 0.10 or later. Adds API documentation, mempool cluster diagrams, and PSBT decoding. [Full release notes](https://github.com/smolcars/rbitcoin-space/releases/tag/v0.6.0)',
    es_ES:
      'Requiere rbitcoin Testnet5 0.10 o posterior. Añade documentación de la API, diagramas de clústeres de la mempool y decodificación de PSBT. [Notas completas](https://github.com/smolcars/rbitcoin-space/releases/tag/v0.6.0)',
    de_DE:
      'Erfordert rbitcoin Testnet5 0.10 oder neuer. Ergänzt API-Dokumentation, Mempool-Clusterdiagramme und PSBT-Decodierung. [Vollständige Versionshinweise](https://github.com/smolcars/rbitcoin-space/releases/tag/v0.6.0)',
    pl_PL:
      'Wymaga rbitcoin Testnet5 0.10 lub nowszego. Dodaje dokumentację API, diagramy klastrów mempoola i dekodowanie PSBT. [Pełne informacje o wydaniu](https://github.com/smolcars/rbitcoin-space/releases/tag/v0.6.0)',
    fr_FR:
      'Nécessite rbitcoin Testnet5 0.10 ou une version ultérieure. Ajoute la documentation de l’API, des diagrammes de groupes de transactions du mempool et le décodage des PSBT. [Notes de version complètes](https://github.com/smolcars/rbitcoin-space/releases/tag/v0.6.0)',
  },
  migrations: { down: IMPOSSIBLE },
})
