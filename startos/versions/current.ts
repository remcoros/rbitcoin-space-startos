import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.7.0:0',
  releaseNotes: {
    en_US:
      'Requires StartOS 0.4.3 or later. Adds a full-screen display and updates to block, transaction, and mining pages. Back up the explorer before updating. This release migrates the database, and returning to an earlier version requires a separate pre-update backup. [Full release notes](https://github.com/smolcars/rbitcoin-space/releases/tag/v0.7.0)',
    es_ES:
      'Requiere StartOS 0.4.3 o posterior. Añade una vista a pantalla completa y actualiza las páginas de bloques, transacciones y minería. Haz una copia de seguridad del explorador antes de actualizar. Esta versión migra la base de datos. Para volver a una versión anterior, necesitas una copia separada hecha antes de actualizar. [Notas completas](https://github.com/smolcars/rbitcoin-space/releases/tag/v0.7.0)',
    de_DE:
      'Erfordert StartOS 0.4.3 oder neuer. Ergänzt eine Vollbildansicht und überarbeitet die Block-, Transaktions- und Mining-Seiten. Sichere den Explorer vor dem Update. Diese Version migriert die Datenbank. Für die Rückkehr zu einer älteren Version brauchst du eine separate Sicherung von vor dem Update. [Vollständige Versionshinweise](https://github.com/smolcars/rbitcoin-space/releases/tag/v0.7.0)',
    pl_PL:
      'Wymaga StartOS 0.4.3 lub nowszego. Dodaje widok pełnoekranowy i odświeża strony bloków, transakcji oraz wydobycia. Przed aktualizacją utwórz kopię zapasową eksploratora. Ta wersja migruje bazę danych. Powrót do starszej wersji wymaga osobnej kopii sprzed aktualizacji. [Pełne informacje o wydaniu](https://github.com/smolcars/rbitcoin-space/releases/tag/v0.7.0)',
    fr_FR:
      'Nécessite StartOS 0.4.3 ou une version ultérieure. Ajoute une vue plein écran et actualise les pages de blocs, de transactions et de minage. Sauvegardez l’explorateur avant la mise à jour. Cette version migre la base de données. Pour revenir à une version antérieure, vous aurez besoin d’une sauvegarde distincte réalisée avant la mise à jour. [Notes de version complètes](https://github.com/smolcars/rbitcoin-space/releases/tag/v0.7.0)',
  },
  migrations: { down: IMPOSSIBLE },
})
