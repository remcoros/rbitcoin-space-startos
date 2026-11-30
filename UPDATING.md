# Updating rbitcoin.space Testnet5

1. Read the upstream source at the image revision. Confirm Testnet5 support,
   its six connection variables, the broadcast switch, and any SQLite migration.
2. Verify the upstream release tag's OCI index has x86_64 and aarch64 builds
   from the release commit. Pin the tag and index digest in
   `startos/manifest/index.ts`, then update `startos/versions/current.ts`
   and its release notes.
3. Compare the supported rbitcoin Testnet5 wrapper's volume, credential path,
   bridge bindings, and action schemas to the current package. If the typed
   action definitions need an update, pin a published commit in `package.json`
   and refresh `package-lock.json`.
4. Run `npm ci` and `make x86`, inspect the x86 package, then run `make arm` and
   inspect the aarch64 package. Follow the README's manual checks on a StartOS
   server when installation is authorized.
