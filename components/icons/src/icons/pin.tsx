import { createIcon } from "../create-icon"

/** Location */
export const PinIcon = createIcon("PinIcon", () => (
  <>
    <path d="M12 21c4.300-4.300 6.500-7.800 6.500-10.900a6.500 6.500 0 0 0-13 0C5.500 13.200 7.700 16.700 12 21z" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--ic-line, currentColor)", strokeOpacity: "var(--ic-line-opacity, 1)" }} />
    <circle cx="12" cy="10" r="2.25" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--ic-line, currentColor)", strokeOpacity: "var(--ic-line-opacity, 1)" }} />
  </>
))

export default PinIcon
