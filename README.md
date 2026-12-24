<p align="center">
  <img src="icon.svg" alt="rbitcoin.space logo" width="21%">
</p>

# rbitcoin.space Testnet5 on StartOS

This sibling of the mainnet package runs the upstream rbitcoin.space image
against the standalone **rbitcoin Testnet5** node on the same StartOS server.
The explorer runs as a separate service with its own storage and web address.
This release requires StartOS **0.4.3 or later**.

## Image and storage

The manifest pins the upstream `0.7.0` release. The OCI index digest is
`sha256:1dc01132674cabf6406848eb2fa3ca0e57dcaff2e807746fdab66dfe3fd50bb7`.
Both x86_64 and aarch64 images use revision
`b15e3e57b880b0652c7749fa0a2f589edcf41d61` and run the frontend and API as UID/GID
65532.

The application code is MIT-licensed. The image embeds DB-IP Lite data under
CC BY 4.0 and includes its attribution at
`/usr/share/doc/rbitcoin-space/DB-IP.md`. [IP Geolocation by DB-IP](https://db-ip.com/)

Package ID `rbitcoin-space-testnet5` owns volume `testnet5-data`, mounted at
`/data`; its SQLite file is `/data/testnet5.sqlite`. The package sets the
volume owner and permissions before launch and backs up that volume. The
image applies one-way SQLite migrations at startup. Keep a separate Testnet5
backup from before updating so subsequent backups do not replace the recovery
point. To return to an earlier release, restore the pre-update backup with
the matching package version. A fresh explorer can rebuild derived history
from the node.

## Node contract

The required running service is `rbitcoin-testnet5`, package version
`>=0.10.0:0`, with health check IDs `rpc`, `electrum`, and `esplora`.

| Host ID and interface ID | Node internal port | Protocol on bridge |
| --- | ---: | --- |
| `rpc` | 18352 | HTTP JSON-RPC with Basic authentication |
| `electrum` | 50005 | Plain Electrum TCP |
| `esplora` | 3005 | HTTP Esplora, with no base path |

The explorer watches each binding with `getBridgeAddress` and uses StartOS's
assigned plaintext bridge ports. The internal ports in the table identify the
bindings. The explorer mounts the node's `public` volume read-only at
`/mnt/rbitcoin-testnet5` and reads its owner-only `.cookie` through the package
supervisor. The file contains `rbitcoin:<password>` and becomes available once
the node's JSON-RPC health check passes. The directory mount lets the watch
follow atomic cookie replacement. The explorer daemon receives the credential
in memory. Explorer backups contain its own data volume.

Two recurring critical StartOS tasks target the node's `apis` and `indexes`
actions. Their partial input requirements are `rpc.selection = enabled`,
`electrum_listen = true`, `esplora_listen = true`, and `sh_index = true`. The
node runs the actions and manages its own credentials. The npm dependency at
`684f0080b283ec5307c0211b0c3933aace667d79` supplies the typed action definitions
and RPC export constants from the published rbitcoin 0.10 wrapper. The SDK sends the action ID
and required inputs to `rbitcoin-testnet5`. All runtime ports are declared
locally against the Testnet5 wrapper contract.

The only network variables passed to the image are `TESTNET5_RPC_HOST`,
`TESTNET5_RPC_PORT`, `TESTNET5_RPC_USER`, `TESTNET5_RPC_PASSWORD`,
`TESTNET5_ELECTRUM_ADDR`, and `TESTNET5_ESPLORA_URL`. The mempool tracker uses
the upstream default. Lightning and Ark providers are left unset, and there
are no explorer settings actions. MCP and Cloudflare Web Analytics are off.
The package uses the upstream disabled defaults for public peer reports,
address-book monitoring, and network crawling.

## Explorer interface and routes

StartOS host ID and UI interface ID are both `testnet5-ui`. The listener is
`[::]:8085`. StartOS proxies plain HTTP on its assigned port (preferred
8085) and terminates TLS on its assigned TLS port (preferred 8446). Use the
assigned address in the Interfaces tab. The UI opens at `/testnet5/`.

| Route | Purpose |
| --- | --- |
| `/testnet5/` | Testnet5 browser UI |
| `/testnet5/tv` | Full-screen display |
| `/testnet5/api/` | Esplora-compatible API, e.g. `/testnet5/api/blocks/tip/height` |
| `/testnet5/app/ws`, `/testnet5/api/v1/ws` | Native and mempool.space-compatible WebSockets |
| `/app/config`, `/assets/`, `/decode`, `/app/decode` | Shared frontend configuration, assets, and decoder |
| `/healthz`, `/readyz` | Server HTTP liveness and per-network readiness |

A future public proxy should route a dedicated hostname to the assigned
**Testnet5 Explorer** origin and preserve paths, query strings, and WebSocket
upgrades. The whole origin is needed because the frontend loads shared root
routes. Preserve the browser's public Host and Origin where required by
upstream same-origin checks. Keep the node's interfaces private.

StartOS generates `X-Forwarded-For` at its HTTP proxy. The explorer trusts it
only from the StartOS bridge gateway. Check which client address reaches the
rate limiter through the final proxy chain. Visitors may share a rate-limit
bucket when StartOS sees the same connector address for them. Request logs
record failures and omit client addresses.

### Transaction broadcasting

Upstream enables transaction submission by default. This package sets
`BROADCAST_ENABLED=false`, which returns HTTP 403 for
`POST /testnet5/api/tx` and `POST /testnet5/api/blindbit/v1/forward-tx` before
the node submission path. The footer hides Broadcast. A direct link to
`/testnet5/tx/push` can still preview a pasted transaction, and the decoder and
read-only POST lookups still work. Preserve those routes for a functional
browser UI.

Publishing this interface allows visitors to browse without a login. For this
deployment, submit signed transactions through a Testnet5 wallet or a separate
node endpoint under the operator's control. Changing the explorer's upstream
broadcast flag would grant transaction submission to anyone who can reach
that instance. The package intentionally has no toggle for that change.

## Readiness and manual deployment checks

Web daemon readiness checks the listener. The node connection check reads
`/readyz` at the explorer origin (including structured HTTP 503 responses)
and requires RPC and Electrum success under `networks.testnet5`. A separate
authenticated `getblockhash(0)` probe within that check requires exactly
`00000000000008c1637e7d3252dc1c333d4546fd6fff6a474b200d674a91d497`.
Other checks cover Esplora's block height, explorer storage, and the address
history index. Chain synchronization and explorer history backfill have their
own timelines.

1. Verify both package identities and StartOS-assigned addresses. In rbitcoin
   Testnet5, complete **Client APIs**, **Indexes**, and any RPC credential task.
   Confirm the node has a Testnet5 peer, is synchronized, and has a healthy
   **JSON-RPC** check.
2. Start the explorer. Confirm **Testnet5 node connection**, **Esplora API**,
   **Explorer storage**, and **Address history index** are healthy. Confirm
   `/readyz` has only `networks.testnet5`, and compare
   `/testnet5/api/block-height/0` with the expected hash above.
3. Open **Testnet5 Explorer** and load a block, transaction, address, and live
   mempool updates. Check `/app/config` lists only `testnet5`, has empty Ark
   and Lightning settings, and reports `broadcast: false`. Confirm the
   navigation reflects those settings. Open **Decoder** and inspect a PSBT.
4. Send empty POST bodies to both disabled broadcast endpoints and expect
   HTTP 403. This check needs no signed transaction.
5. Rotate the node's RPC credentials and confirm the explorer reconnects using
   the new cookie.
6. When public routing is separately authorized, repeat browser, WebSocket,
   and broadcast checks from the public hostname. Verify the origin and
   rate-limit behavior through the final proxy, and confirm mainnet still
   opens at its own address.

Upstream references are [configuration](https://github.com/smolcars/rbitcoin-space/blob/v0.7.0/docs/CONFIG.md),
[API](https://github.com/smolcars/rbitcoin-space/blob/v0.7.0/docs/API.md), and
[WebSocket](https://github.com/smolcars/rbitcoin-space/blob/v0.7.0/docs/WS.md).

## Releases

Push the `testnet5` branch before tagging a release. Tag the release commit on
that branch with a signed tag ending in `-testnet5`, such as
`v0.7.0_0-testnet5` for package version `0.7.0:0`. The GitHub Release workflow
verifies that the tagged commit is on `origin/testnet5` and builds from the tag.
