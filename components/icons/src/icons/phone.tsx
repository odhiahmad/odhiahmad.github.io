import { createIcon } from "../create-icon"

/** Phone */
export const PhoneIcon = createIcon("PhoneIcon", () => (
  <>
    <rect x="6.5" y="3" width="11" height="18" rx="2.5" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--ic-line, currentColor)", strokeOpacity: "var(--ic-line-opacity, 1)" }} />
    <path d="M10.5 17.5h3" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--ic-line, currentColor)", strokeOpacity: "var(--ic-line-opacity, 1)" }} />
  </>
))

export default PhoneIcon
