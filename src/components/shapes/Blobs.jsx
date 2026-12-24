function Shape({ viewBox = "0 0 200 200", className = "", children }) {
  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`overflow-visible fill-current pointer-events-none ${className}`}
    >
      {children}
    </svg>
  );
}

export function SplashBlob({ className }) {
  return (
    <Shape className={className}>
      <path d="M100 30 C120 30 128 4 150 12 C172 22 148 48 164 64 C180 80 200 74 196 100 C192 124 164 110 154 134 C146 156 172 178 148 188 C124 198 120 162 96 164 C72 166 60 196 40 182 C20 166 50 144 40 122 C30 102 2 112 4 86 C8 60 42 76 56 58 C70 40 50 14 72 10 C90 8 84 30 100 30 Z" />
      <circle cx="184" cy="34" r="8" />
      <circle cx="16" cy="150" r="6" />
      <circle cx="28" cy="164" r="3" />
    </Shape>
  );
}

export function PuddleBlob({ className }) {
  return (
    <Shape className={className}>
      <path d="M58 42 C86 26 108 58 138 46 C170 32 198 58 192 92 C186 122 156 112 146 138 C136 168 104 180 78 164 C56 150 66 126 38 118 C10 110 0 88 12 66 C22 46 40 52 58 42 Z" />
    </Shape>
  );
}

export function CornerBlob({ className }) {
  return (
    <Shape className={className}>
      <path d="M0 0 L190 0 C196 28 168 44 142 42 C112 40 100 58 104 84 C108 114 82 128 58 122 C32 116 20 134 24 158 C28 180 16 196 0 198 Z" />
      <circle cx="132" cy="84" r="9" />
      <circle cx="52" cy="160" r="5" />
    </Shape>
  );
}

export function Ribbon({ className }) {
  return (
    <Shape viewBox="0 0 300 200" className={className}>
      <path d="m 0 8 c 22 -4 40 10 44 36 C 48 68 58 82 80 80 C 102 78 100 58 122 58 C 146 58 146 92 170 108 C 194 124 214 112 240 128 C 262 142 281 191 249 187 C 184 183 210 223 170 223 C 145 223 125 200 108 195 C 85 190 76 179 70 170 C 61 155 44 162 29 160 C 7 159 4 151 0 136 z" />
      <circle cx="94" cy="32" r="11" />
      <circle cx="72" cy="25" r="4" />
      <circle cx="222" cy="86" r="10" />
      <circle cx="250" cy="104" r="3" />
    </Shape>
  );
}
export function Ribbon2({ className }) {
  return (
    <Shape viewBox="0 0 300 200" className={className}>
      <path d="m 0 8 c 22 -4 40 10 44 36 C 48 68 58 82 80 80 C 102 78 104 70 124 54 C 185 12 135 132 213 91 C 278 52 267 149 230 165 C 184 183 212 197 194 212 C 185 220 170 225 150 216 C 116 192 157 168 117 167 C 99 168 59 180 72 138 C 87 109 4 151 -1 81 z" />
      <circle cx="94" cy="20" r="11" />
      <circle cx="72" cy="14" r="4" />
      <circle cx="282" cy="146" r="10" />
      <circle cx="250" cy="104" r="3" />
    </Shape>
  );
}
export function Squiggle({ className }) {
  return (
    <Shape viewBox="0 0 300 80" className={className}>
      <path
        d="M8 50 C38 8 68 8 98 40 C128 72 158 72 188 40 C218 8 252 12 292 42"
        fill="none"
        stroke="currentColor"
        strokeWidth="14"
        strokeLinecap="round"
      />
    </Shape>
  );
}
