import { createIcon } from "../create-icon"

/** Backend */
export const ServerIcon = createIcon("ServerIcon", () => (
  <>
    <rect x="3" y="4" width="18" height="7" rx="2.5" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--ic-line, currentColor)", strokeOpacity: "var(--ic-line-opacity, 1)" }} />
    <rect x="3" y="13" width="18" height="7" rx="2.5" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--ic-line, currentColor)", strokeOpacity: "var(--ic-line-opacity, 1)" }} />
    <circle cx="7" cy="7.5" r="1.05" stroke="none" style={{ fill: "var(--ic-line, currentColor)", fillOpacity: "var(--ic-line-opacity, 1)" }} />
    <circle cx="7" cy="16.5" r="1.05" stroke="none" style={{ fill: "var(--ic-line, currentColor)", fillOpacity: "var(--ic-line-opacity, 1)" }} />
    <path d="M11.500 7.500h5.500" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--ic-line, currentColor)", strokeOpacity: "var(--ic-line-opacity, 1)" }} />
    <path d="M11.500 16.500h5.500" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--ic-line, currentColor)", strokeOpacity: "var(--ic-line-opacity, 1)" }} />
  </>
))

export default ServerIcon
