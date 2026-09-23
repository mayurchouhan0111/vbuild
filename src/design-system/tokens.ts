export const VBuildTokens = {
  colors: {
    canvas: '#f9f6f4',
    card: '#fcfbfa',
    border: '#e5e2e0',
    primary: '#574fff',
    textMain: '#282628',
    textMuted: '#58585e',
    metricPositive: '#109356',
    amber: '#ffb031',
    orange: '#ff5c2b',
    white: '#ffffff',
  },
  typography: {
    fontFamily: "'Host Grotesk', 'Plus Jakarta Sans', sans-serif",
    h1: "text-[38px] sm:text-[54px] md:text-[68px] font-bold text-[#282628] leading-[1.16] tracking-[-0.02em]",
    h2: "text-[30px] sm:text-[36px] font-bold text-[#282628] leading-[1.2] tracking-normal",
    h3: "text-[20px] sm:text-[22px] font-bold text-[#282628] tracking-normal",
    body: "text-base sm:text-[18px] text-[#58585e] leading-[1.5] font-medium",
  },
  radius: {
    card: 'rounded-2xl',      // 16px
    inner: 'rounded-xl',      // 13.12px
    pill: 'rounded-full',     // 9999px
  },
  shadows: {
    card: 'shadow-xs',
    elevated: 'shadow-md shadow-[#282628]/5',
  }
};

export const BartoonTokens = VBuildTokens;
