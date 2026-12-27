# CryptoView for Linux

[![Release](https://img.shields.io/github/v/release/MrAurevo/CryptoView-Linux?style=flat-square)](https://github.com/MrAurevo/CryptoView-Linux/releases/latest)
[![License: GPL-3.0-or-later](https://img.shields.io/badge/license-GPL--3.0--or--later-blue?style=flat-square)](LICENSE)
[![Platform: Linux (Flatpak)](https://img.shields.io/badge/platform-Linux%20(Flatpak)-555?style=flat-square)](#install-on-linux-flatpak)

The Linux edition of **CryptoView**, a Mr-Aurevo-X "View" app: a local news reader with a neutral read and visible sources. It reads public feeds, groups articles about the same story, and shows whether a story was cross-checked by at least two distinct outlets. It does not write, summarise or rank the news, and it gives no investment advice.

This repository holds the Linux code and its releases: the app (`apps/cryptoview`), the shared ViewKit core it needs (`packages/core`, `crates/viewkit-platform`) and the Flatpak packaging. The source of all three View apps, with Windows and Android, is [MrAurevo/ViewKit](https://github.com/MrAurevo/ViewKit).

![CryptoView: prices page](docs/screenshots/cryptoview.png)

*Prices page. Example screenshot: public market prices from the day it was taken, no personal data.*

## Features

A local crypto journal: news, prices, coin pages and market analyses. No price prediction, no investment advice.

- **Journal**: grouped and cross-checked news in four desks: Markets, Bitcoin, Ethereum & altcoins, Regulation. Sponsored content, presales, buying guides and "price predictions" are filtered out.
- **Prices**: the top 100 coins by market cap, in euros (CoinGecko), as a table or as bubbles. Favourites, total market cap and BTC · ETH dominance. Refreshed every two minutes.
- **Coins**: one coin in detail: charts, key figures, description, official links, and the journal stories that mention it. Its *landmarks* and *points of caution* each apply a fixed, displayed rule to the coin's figures, with no added opinion.
- **Pros**: the Fear & Greed index (alternative.me) over 30 days, then market analyses from named authors, each with its point of view stated.
- **More**: Week, Actors, Following, Glossary, Charter, Settings (source health, up to 20 personal RSS or Atom feeds).

## Install on Linux (Flatpak)

Flatpak is the only Linux format (app ID `org.mraurevox.CryptoView`, GNOME 51 runtime). Download `org.mraurevox.CryptoView-<version>.flatpak` from the [latest release](https://github.com/MrAurevo/CryptoView-Linux/releases/latest), check its SHA-256 against the release notes, and install it:

```bash
sha256sum org.mraurevox.CryptoView-0.5.2.flatpak
flatpak install --user org.mraurevox.CryptoView-0.5.2.flatpak
flatpak run org.mraurevox.CryptoView
```

Flatpak fetches the GNOME 51 runtime from Flathub if it is missing. To update, install the newer bundle the same way (`flatpak install --user --reinstall <file>`). Uninstall, data included: `flatpak uninstall --delete-data org.mraurevox.CryptoView`.

The sandbox only gets what the app needs: network, Wayland/X11 and GPU access, and `~/.config/Mr-Aurevo-X` for the settings shared by the Mr-Aurevo-X apps. Data and caches stay in `~/.var/app/org.mraurevox.CryptoView/`.

The in-app version check is off by default. When you turn it on, it reads the latest release of this repository and only shows a link; nothing is downloaded or installed by itself.

## Build from source

Prerequisites: Node.js 22, Rust stable 1.92 or newer, and the WebKitGTK 4.1 development packages (Arch/CachyOS: `webkit2gtk-4.1`; Debian/Ubuntu: `libwebkit2gtk-4.1-dev libgtk-3-dev libsoup-3.0-dev librsvg2-dev`).

```bash
npm ci
npm run check                      # types, lint and tests
cargo test --manifest-path crates/viewkit-platform/Cargo.toml
cargo test --locked --manifest-path apps/cryptoview/src-tauri/Cargo.toml
apps/cryptoview/LANCER.sh                 # development window (tauri dev)
```

Flatpak bundle (needs `flatpak-builder`; the GNOME 51 runtime and the SDK extensions come from Flathub):

```bash
packaging/build-flatpak.sh cryptoview --install
```

The bundle lands in `dist/flatpak/`.

## Privacy

No account, no telemetry, no Mr-Aurevo-X server. Every request goes straight from your computer to a public feed or data provider, which sees your IP address. [`apps/cryptoview/PRIVACY.md`](apps/cryptoview/PRIVACY.md) lists every host the app contacts, what stays on your computer and how to delete it all. Terms of use: [`apps/cryptoview/TERMS.md`](apps/cryptoview/TERMS.md).

## Support the project

If the app saves you time, you can support the author: https://mraurevo.com/#support. Donations are voluntary and are not a license fee. They do not buy support, updates or any right; see [TERMS.md](apps/cryptoview/TERMS.md).

## Security

Please report vulnerabilities privately: see [SECURITY.md](SECURITY.md).

## Contributing

Issues are welcome (bugs, ideas). Pull requests are not accepted.

## Disclaimer

> [!IMPORTANT]
> **Provided as is, without warranty of any kind.** You use it at your own risk. To the extent permitted by law, the author is not liable for any damage or loss of data.
>
> **The only official downloads are the [releases of this repository](https://github.com/MrAurevo/CryptoView-Linux/releases).** The author is not responsible for copies, modified versions or downloads offered anywhere else.

## License

CryptoView is free software under the GNU General Public License, version 3 or later: GPL-3.0-or-later, the same license as ViewKit and the Windows edition. See [LICENSE](LICENSE) (unofficial French summary: [LICENSE.fr.md](LICENSE.fr.md)). See also:
- [NOTICE](NOTICE);
- [THIRD_PARTY_NOTICES.md](apps/cryptoview/THIRD_PARTY_NOTICES.md) for third-party components;
- [TRADEMARK.md](TRADEMARK.md) for the name and logo;
- [TERMS.md](apps/cryptoview/TERMS.md) for the terms of use.


Copyright © 2026 Mr-Aurevo-X

---

https://mraurevo.com
