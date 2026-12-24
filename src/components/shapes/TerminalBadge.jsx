const Punc = ({ children }) => <span className="text-white/45">{children}</span>;
const Tag = ({ children }) => <span className="text-[#B77BFF]">{children}</span>;

const Hl = ({ children }) => (
  <span className="mx-1 inline-block -rotate-2 rounded-[6px_3px_7px_4px] bg-[#5BE6A6] px-1.5 font-bold text-[#0D0D14]">
    {children}
  </span>
);

const Line = ({ indent = 0, children }) => (
  <p
    className="whitespace-nowrap font-mono text-xs tracking-wide text-white"
    style={{ marginLeft: indent * 12 }}
  >
    {children}
  </p>
);

function TerminalBadge({ className = "", fileName = "superpower.tsx" }) {
  return (
    <div
      className={`relative min-w-max rounded-[22px_30px_20px_34px] border-4 border-white bg-[#0D0D14] shadow-[-8px_8px_0_0_#8E23F8] ${className}`}
    >
      <span className="absolute -top-4 left-4 -rotate-4 rounded-[8px_14px_9px_12px] border-[3px] border-[#0D0D14] bg-[#5BE6A6] px-3 py-0.5 text-xs font-bold text-[#0D0D14]">
        {fileName}
      </span>

      <div className="flex justify-end gap-1.5 pr-4 pt-3" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-[60%_40%_55%_45%] bg-[#5BE6A6]" />
        <span className="h-2.5 w-2.5 rounded-[45%_55%_40%_60%] bg-[#FFC928]" />
        <span className="h-2.5 w-2.5 rounded-[55%_45%_60%_40%] bg-[#2F6BFF]" />
      </div>

      <div className="space-y-2 px-4 pb-5 pt-3">
        <Line>
          <Punc>&lt;</Punc><Tag>Design</Tag><Punc>&gt;</Punc>
        </Line>
        <Line indent={1}>
          <Punc>&lt;</Punc><Tag>Status</Tag><Punc>&gt;</Punc>
          <Hl>ready for action</Hl>
          <Punc>&lt;/</Punc><Tag>Status</Tag><Punc>&gt;</Punc>
        </Line>
        <Line indent={1}>
          <Punc>&lt;</Punc><Tag>Superpower</Tag>
          <span className="ml-2">on<Punc>=</Punc></span>
          <Hl>{"{true}"}</Hl>
          <Punc>/&gt;</Punc>
        </Line>
        <Line>
          <Punc>&lt;/</Punc><Tag>Design</Tag><Punc>&gt;</Punc>
          <span className="ml-1 inline-block h-3.5 w-1.5 animate-pulse rounded-sm bg-[#5BE6A6] align-middle" />
        </Line>
      </div>

      <svg
        viewBox="0 0 40 40"
        aria-hidden="true"
        className="absolute -bottom-5 -right-5 h-10 w-4 fill-none stroke-[#5BE6A6] stroke-1"
        strokeLinecap="round"
      >
        <path d="M22 34 L23 37 M30 28 L37 33 M33 19 L38 18" />
      </svg>
    </div>
  );
}

export default TerminalBadge;