import { createIcon } from "../create-icon"

/** WhatsApp chat */
export const ChatIcon = createIcon("ChatIcon", () => (
  <>
    <path d="M12 4a8.5 8 0 0 1 0 16c-1.3 0-2.6-.3-3.700-.8L4 20l1-3.700A7.700 7.700 0 0 1 3.500 12 8.500 8 0 0 1 12 4z" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--ic-line, currentColor)", strokeOpacity: "var(--ic-line-opacity, 1)" }} />
    <path d="M8.500 10.500h7" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--ic-line, currentColor)", strokeOpacity: "var(--ic-line-opacity, 1)" }} />
    <path d="M8.500 14h4" fill="none" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: "var(--ic-line, currentColor)", strokeOpacity: "var(--ic-line-opacity, 1)" }} />
  </>
))

export default ChatIcon
