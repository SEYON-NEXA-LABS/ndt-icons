# Publishing & Staging `@ndtexchange/icons` on npmjs

Run these commands from `packages/ndt-icons/`.

## 1. Run checks & export SVGs
```powershell
cd packages\ndt-icons
npm run typecheck
npm run export:svgs
```

## 2. Bump the version
```powershell
npm version patch   # 0.1.0 -> 0.1.1 (bug fixes / small icon tweaks)
npm version minor   # 0.1.0 -> 0.2.0 (new icons / domain modules)
```

## 3. Dry-run (verify package contents)
```powershell
npm publish --dry-run
```

## 4. Sign in to npm (if not already)
```powershell
npm login
```

## 5. Publish

- **Stage under the `next` dist-tag** (keeps `latest` unchanged):
  ```powershell
  npm publish --access public --tag next
  ```
- **Or publish directly as `latest`:**
  ```powershell
  npm publish --access public
  ```

### Promote a staged version to `latest`
```powershell
npm dist-tag add @ndtexchange/icons@<version> latest
```

## 6. Update the main app
From the repo root (`d:\seyon_nexa_labs\projects\ndtexchange`):
```powershell
cd ..\..
npm install @ndtexchange/icons@next    # if staged with --tag next
# or
npm install @ndtexchange/icons@latest  # if published as latest
```
