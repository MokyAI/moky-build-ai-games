# Error codes — Build a game for Moky

Pre-flight is local and prints plain sentences; the codes below come from the API when you deploy afterwards.

| `error` | What it means | What to do |
|---|---|---|
| `login_required` | No token, or it expired (HTTP 401) | Ask the user to run `python3 scripts/moky.py token` again |
| `no_index_html` | No `index.html` at the zip root | Point at the build output directory |
| `too_large` / `zip_too_large` / `too_many_files` | Over the size or file-count limit | Compress assets, drop source maps |
| `bad_response` / cannot connect | Network problem or the site is busy | Wait a moment and retry once; don't loop |
