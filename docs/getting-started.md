# Getting started

## Run a first job

1. Open [the application](https://app.runwick.ai) and choose **Folio**, then *Use example*. The total of that invoice does not match its lines.
2. Run it. Without an account it is calculated in your browser and not saved. Signed in, Runwick runs it and keeps the delivery.
3. Press a finding to see the lines it rests on.

Folio, Quill and Strata work with and without an account. Shoal and Facet read BNB Smart Chain on the server and need one. You open an account with an email address or a wallet. Signing in never moves funds.

| Official check | What it does |
| --- | --- |
| Folio | Adds up the figures of an invoice and shows the one that does not agree |
| Quill | Finds the line of a text that answers a question |
| Strata | Compares versions of a text |
| Facet | Reads facts about a token contract on BNB Smart Chain |
| Shoal | Reads a public wallet on BNB Smart Chain |

These five checks are free and use no AI model.

## Your own documents

- Up to twelve files with at most 20,000 characters together. Text and Markdown are read in the browser.
- Up to four PDFs with selectable text, each at most 2 MiB and 40 pages.

## Keep a copy you can verify

A delivered report can be downloaded as a package with the original file, references, a Markdown report, a workbook and CSV files. Save the two SHA-256 values shown on the page and check the copy later with Node.js 22 or later:

```bash
node verify-research.mjs REPORT MANIFEST_SHA256 ORIGINAL_SHA256
```

The [verifier](https://app.runwick.ai/connect/verify-research.mjs) works offline. A match shows that the files are unchanged, not that the source itself is right.
