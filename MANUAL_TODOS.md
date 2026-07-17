# Manual TODOs

Steps only the owner (not an agent) should do.

## Wiring the Automation Status section to live health data

The "Automation Status" section (`src/components/automationStatus.jsx`) currently
renders bundled sample data from `src/data/automationHealth.sample.json`. That
sample mirrors the shape produced by the `_Orchestrator` health-report
convention (see `_Orchestrator/docs/HEALTH_SCHEMA.md` and the
`_Orchestrator/health/*.json` files) — one object per automation with
`{ name, status, lastRun, lastResult, nextRun? }` — but only `name`, `status`,
and `lastRun` are ever rendered (see the component's own comment).

This site is a static GitHub Pages build with no server and no access to your
local filesystem at runtime, so it cannot read `_Orchestrator/health/` directly
— hardcoding a local path like `/Users/you/Documents/.../_Orchestrator/health`
into the repo would break for anyone else who clones it and would leak your
machine's directory layout. Pick one of these instead when you're ready to go
live:

1. **Copy at build time (simplest).** Before running `npm run build`/`deploy`,
   copy the current `_Orchestrator/health/*.json` files into a single array
   and overwrite `src/data/automationHealth.sample.json` with it (a ~10-line
   script, run locally, not committed as a cross-repo path). Commit the
   updated JSON like any other data change.
2. **Fetch at runtime.** Publish the health JSON somewhere reachable over
   HTTPS (e.g. a gist, a small endpoint, or a file in a public repo) and
   change `AutomationStatus` to `fetch()` it instead of statically importing
   the sample file. Keep the same shape so no other code needs to change.

Either way, don't hardcode an absolute filesystem path into this repo.

## Reviewing/merging this branch

`feat/automation-status` was built by an agent and left unmerged and unpushed
on purpose. To ship it:

```
git log master..feat/automation-status   # review the diff
git checkout master
git merge feat/automation-status         # or open a PR after pushing
```

Nothing has been pushed to `origin` — pushing and merging are your call.
