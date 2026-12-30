/** Never treat a draft flag as a privacy boundary for a public repository.
 * @param {{ draft?: boolean, demo?: boolean }} data
 * @param {{ preview?: boolean }} [options]
 */
export function isVisible({ draft = false, demo = false }, { preview = false } = {}) {
  return !draft && (preview || !demo);
}
