import { createIcon } from "../create-icon"

/** Email */
export const MailIcon = createIcon("MailIcon", () => (
  <>
    <rect x="3" y="5" width="18" height="14" rx="3" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--ic-line, currentColor)", strokeOpacity: "var(--ic-line-opacity, 1)" }} />
    <path d="M3.5 8l7.3 5.2a2 2 0 0 0 2.4 0L20.5 8" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--ic-line, currentColor)", strokeOpacity: "var(--ic-line-opacity, 1)" }} />
  </>
))

export default MailIcon
