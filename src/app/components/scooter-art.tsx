export default function ScooterArt({ color }: { color: string }) {
  return (
    <svg
      aria-hidden="true"
      className="scooter-art"
      viewBox="0 0 760 430"
      fill="none"
    >
      <ellipse cx="414" cy="374" rx="277" ry="17" fill="#141914" opacity=".1" />
      <circle cx="224" cy="326" r="72" fill="#202522" />
      <circle cx="224" cy="326" r="48" fill="#e9ece4" />
      <circle cx="224" cy="326" r="9" fill="#7e877e" />
      <circle cx="614" cy="326" r="72" fill="#202522" />
      <circle cx="614" cy="326" r="48" fill="#e9ece4" />
      <circle cx="614" cy="326" r="9" fill="#7e877e" />
      <path d="M170 300c8-36 27-53 54-53 25 0 44 14 53 41" fill="#292e2a" />
      <path d="M559 288c5-30 24-49 55-49 28 0 48 16 56 48" fill="#292e2a" />
      <path d="M269 287h296l34 29H283c-16 0-25-12-14-29Z" fill={color} />
      <path
        d="m573 304 43-151"
        stroke="#343a35"
        strokeWidth="18"
        strokeLinecap="round"
      />
      <path
        d="m573 304 43-151"
        stroke={color}
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M600 146h86"
        stroke="#252b26"
        strokeWidth="13"
        strokeLinecap="round"
      />
      <path
        d="M618 151v30"
        stroke="#252b26"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M653 302v15"
        stroke="#e9f4b7"
        strokeWidth="8"
        strokeLinecap="round"
      />
      <path
        d="M264 286 248 269"
        stroke="#252b26"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path d="M296 316h240" stroke="#fff" strokeWidth="2" opacity=".36" />
      <path
        d="M538 295c11-6 22-7 32-3"
        stroke="#282e29"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M333 282c3-14 14-24 29-24h111"
        stroke="#353c36"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <rect x="389" y="270" width="93" height="21" rx="10.5" fill="#252b26" />
      <path
        d="M412 278h43"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="612" cy="326" r="18" fill="#b9c3b9" />
      <circle cx="224" cy="326" r="18" fill="#b9c3b9" />
    </svg>
  );
}
