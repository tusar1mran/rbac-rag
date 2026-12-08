# Corpus

Source documents for the AccessGuard RAG index. The 15 starter documents are **synthetic**: they describe a
fictional company and contain no real people, clients, contracts, pricing or customer data. Documents added
through the dashboard are saved here too, so this folder is always the source of truth.

- The folder a file sits in sets its access level: `public/`, `internal/`, `confidential/`.
- Each file is split on `##` headings; each section becomes one searchable chunk.
- Front matter (`title`, `department`) is required.
- To add documents, use the dashboard at /dashboard, or drop anonymised `.md` files in the right folder and run `npm run seed`.
  Do not add production data or customer extracts.
- `MANIFEST.json` is regenerated on every ingest. It lists every file, its level, chunk count and the
  embedding model used.
