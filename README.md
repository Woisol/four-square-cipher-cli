# four-square-cipher-cli

Classical four-square cipher CLI for educational use only; not suitable for protecting sensitive data.

Install globally with `pnpm add -g @woisol-g/four-square-cipher-cli`.

```sh
four-square-cipher enc --key1 SECRET --key2 CIPHER -i 'HELLO WORLD'
four-square-cipher dec -k SECRET -k CIPHER --in-file encrypted.txt -o plain.txt
```

Options: `--alphabet` (exactly 25 unique uppercase A-Z letters), `--alphabet-rule merge:OQ|merge:IJ` (default `merge:OQ`), `--filler X` (default X). A custom alphabet takes precedence over the rule. Nonletters stay in place without splitting pairs. Odd encryption gets one trailing filler; decryption never strips filler. If both input options are set, `--in` wins with a warning. Invalid key characters are warned and ignored.

First use creates `~/.config/four-square-cipher-cli/config.json` with `{ "alphabet": "", "alphabet-rule": "merge:OQ", "filler": "X" }`.

The installed command is `four-square-cipher`. Node.js 20+ and pnpm required. Run `pnpm check` for tests, type-checking, and a Rolldown CLI bundle (`dist/cli.js`). The published tarball includes the executable and its `bin` mapping. Push a `v*` tag to publish after adding `NODE_AUTH_TOKEN` to GitHub Actions secrets.
