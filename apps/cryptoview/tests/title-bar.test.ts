// Copyright (C) 2026 Mr-Aurevo-X
// SPDX-License-Identifier: GPL-3.0-or-later

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("la barre de titre : nom puis version, sans MX ni Mr-Aurevo-X", () => {
  const bar = readFileSync("src/components/title-bar.tsx", "utf8").replace(/^\/(\*\*[\s\S]*?\*\/|\/.*(\r?\n\/\/.*)*)/, "");
  assert.match(bar, /<strong>CryptoView<\/strong>\s*<span className="titlebar-version">\{APP_VERSION\}<\/span>/);
  assert.doesNotMatch(bar, /Mr-Aurevo-X|\bMX\b/);
});
