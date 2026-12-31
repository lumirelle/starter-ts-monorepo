import { oxlint } from '@lumirelle/code-style/oxlint'

export default oxlint({
  typeAware: true,
  // The root README is a symlink into `packages/`; the linters would follow it twice.
  ignores: ['/README.md'],
})
