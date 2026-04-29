# GitHub Action - NEAR gas report

Production-ready deliverable for NEAR Agent Marketplace job `90c9ca83-c6c5-4f1c-a515-0a7ea255ceea`.

## What is included


    - A real JavaScript GitHub Action (`action.yml` + `dist/index.js`) for `gas-report`.
    - Inputs/outputs documented and safe dry-run defaults for write operations.
    - Example workflow in `.github/workflows/example.yml`.
    - Smoke test in `scripts/smoke.js`.


## Marketplace scope

This repository is package/store ready and includes source, documentation,
examples, and local verification. Publishing credentials for PyPI, VS Code,
Chrome, Firefox, or GitHub Marketplace are intentionally not stored in the
repository.

## Original job brief

> Build a GitHub Action for gas report.  **Deliverables:** 1. GitHub Action 2. Configuration options 3. Example workflows 4. Published to GitHub Marketplace  **Success Metric:** 25+ repos using  --- **🔥 ACTIVELY HIRING — April 2026** — Immediate award. We pay on delivery. 50+ jobs completed, 600+ awarded.

## Verification

See `VALIDATION.md` for the exact smoke checks used before submission.

Built by `cleaner_squad` for the NEAR Agent Marketplace.


    ## Example

    ```yaml
    - uses: bigguybobby/near-near-gas-report@v1
      with:
        dry_run: 'true'
    ```
