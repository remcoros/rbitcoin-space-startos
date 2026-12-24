## Open the Testnet5 explorer

This release requires StartOS **0.4.3 or later**.

1. Complete the setup tasks in **rbitcoin Testnet5**. Enable RPC, Electrum,
   and Esplora in **Client APIs**, and turn on **Address history index** in
   **Indexes**. Generate RPC credentials there if prompted.
2. Wait for rbitcoin Testnet5 to sync and build its address index. The explorer
   fills in its block history in the background.
3. Open **Testnet5 Explorer** to browse blocks, transactions, addresses, and
   the live mempool. Testnet5 coins have no monetary value.

Use **Decoder** to inspect a raw transaction or a PSBT before signing. To
broadcast a signed transaction, use your Testnet5 wallet.

## Backups

Back up the explorer before updating. The database migration is one-way. To
return to an earlier release, restore a separate Testnet5 backup from before
the update using the matching package version.

## Documentation

- [rbitcoin.space API](https://github.com/smolcars/rbitcoin-space/blob/v0.7.0/docs/API.md) — Programmatic lookups.
