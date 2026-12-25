import { oxlint } from '@lumirelle/code-style'

export default oxlint({
  typeAware: true,
  typeCheck: true,
  // The root README is a symlink into `packages/`; the linters would follow it twice.
  ignores: ['/README.md'],
})
