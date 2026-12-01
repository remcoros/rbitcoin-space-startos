import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.6.0:0',
  releaseNotes: {
    en_US:
      'Requires rbitcoin 0.10 or later. Respects the prune boundary when loading block history, correctly handles address lookups and unknown transactions with rbitcoin 0.10, and adds API documentation, mempool cluster diagrams, and a PSBT decoder. [Full release notes](https://github.com/smolcars/rbitcoin-space/releases/tag/v0.6.0)',
    es_ES:
      'Requiere rbitcoin 0.10 o posterior. Respeta el límite de poda al cargar el historial de bloques, corrige las consultas de direcciones y el tratamiento de transacciones desconocidas con rbitcoin 0.10, y añade documentación de la API, diagramas de clústeres de la mempool y un decodificador de PSBT. [Notas completas](https://github.com/smolcars/rbitcoin-space/releases/tag/v0.6.0)',
    de_DE:
      'Erfordert rbitcoin 0.10 oder neuer. Beachtet beim Laden des Blockverlaufs die Pruning-Grenze, korrigiert Adressabfragen und die Behandlung unbekannter Transaktionen mit rbitcoin 0.10 und ergänzt API-Dokumentation, Mempool-Clusterdiagramme und einen PSBT-Decoder. [Vollständige Versionshinweise](https://github.com/smolcars/rbitcoin-space/releases/tag/v0.6.0)',
    pl_PL:
      'Wymaga rbitcoin 0.10 lub nowszego. Uwzględnia granicę przycinania przy wczytywaniu historii bloków, poprawnie obsługuje zapytania o adresy i nieznane transakcje z rbitcoin 0.10 oraz dodaje dokumentację API, diagramy klastrów mempoola i dekoder PSBT. [Pełne informacje o wydaniu](https://github.com/smolcars/rbitcoin-space/releases/tag/v0.6.0)',
    fr_FR:
      'Nécessite rbitcoin 0.10 ou une version ultérieure. Respecte la limite d’élagage lors du chargement de l’historique des blocs, corrige les recherches d’adresses et le traitement des transactions inconnues avec rbitcoin 0.10, et ajoute une documentation de l’API, des diagrammes de groupes de transactions du mempool et un décodeur PSBT. [Notes de version complètes](https://github.com/smolcars/rbitcoin-space/releases/tag/v0.6.0)',
  },
  migrations: { down: IMPOSSIBLE },
})
