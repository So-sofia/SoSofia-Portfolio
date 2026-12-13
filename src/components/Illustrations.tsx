import React from 'react';

export const BrandRingMark: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <path
      d="M18 4C10.268 4 4 10.268 4 18C4 25.732 10.268 32 18 32C25.732 32 32 25.732 32 18C32 10.268 25.732 4 18 4ZM18 25C14.134 25 11 21.866 11 18C11 14.134 14.134 11 18 11C21.866 11 25 14.134 25 18C25 21.866 21.866 25 18 25Z"
      fill="#0B0B0B"
    />
    <path d="M18 4L22 11.5L18 11V4Z" fill="#FFFFFF" />
  </svg>
);

export const HeroPortraitIllustration: React.FC = () => (
  <svg viewBox="0 0 440 440" fill="none" className="w-full h-full block" role="img" aria-label="索菲亚矢量个人头像插画">
    <rect width="440" height="440" fill="#F7C644" />
    {/* Subtle decorative dots in background */}
    <circle cx="62" cy="72" r="5" fill="#0B0B0B" opacity="0.12" />
    <circle cx="378" cy="96" r="6" fill="#0B0B0B" opacity="0.12" />

    {/* Coral dotted shoulders */}
    <path
      d="M28 440C42 344 116 292 220 292C324 292 398 344 412 440H28Z"
      fill="#F66C78"
      stroke="#0B0B0B"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    {/* Polka dots on sweater */}
    <g fill="#F7C644">
      <circle cx="118" cy="368" r="7" />
      <circle cx="168" cy="346" r="7" />
      <circle cx="220" cy="362" r="7" />
      <circle cx="272" cy="346" r="7" />
      <circle cx="322" cy="368" r="7" />
      <circle cx="92" cy="410" r="7" />
      <circle cx="148" cy="404" r="7" />
      <circle cx="198" cy="416" r="7" />
      <circle cx="250" cy="404" r="7" />
      <circle cx="302" cy="414" r="7" />
      <circle cx="352" cy="410" r="7" />
    </g>

    {/* Turtleneck collar */}
    <rect
      x="174"
      y="256"
      width="92"
      height="48"
      rx="18"
      fill="#F66C78"
      stroke="#0B0B0B"
      strokeWidth="3.5"
    />

    {/* Neck */}
    <rect
      x="196"
      y="224"
      width="48"
      height="40"
      fill="#FFFFFF"
      stroke="#0B0B0B"
      strokeWidth="3.5"
    />

    {/* Ear */}
    <circle cx="288" cy="182" r="22" fill="#FFFFFF" stroke="#0B0B0B" strokeWidth="3.5" />
    <path d="M282 176C287 174 292 178 290 185" stroke="#0B0B0B" strokeWidth="3" strokeLinecap="round" />

    {/* Face */}
    <path
      d="M156 146C156 112 184 86 220 86C256 86 284 112 284 146V192C284 226 256 250 220 250C184 250 156 226 156 192V146Z"
      fill="#FFFFFF"
      stroke="#0B0B0B"
      strokeWidth="3.5"
    />

    {/* Beard / lower jaw styling */}
    <path
      d="M156 190C156 224 184 250 220 250C256 250 284 224 284 190C276 206 256 212 238 206C228 202 222 198 214 198C194 198 176 210 156 190Z"
      fill="#0B0B0B"
    />
    {/* Smile inside beard */}
    <path
      d="M202 214C208 224 224 224 230 214H202Z"
      fill="#FFFFFF"
    />

    {/* Hair */}
    <path
      d="M154 156C146 136 130 132 122 122C136 118 144 112 146 102C132 102 124 94 120 84C144 82 162 74 182 64C202 54 222 46 240 42C242 52 246 58 256 60C274 62 292 78 294 102C296 122 288 136 278 144C264 134 236 128 206 134C184 138 166 146 154 156Z"
      fill="#0B0B0B"
      stroke="#0B0B0B"
      strokeWidth="3"
      strokeLinejoin="round"
    />

    {/* Happy arched eyes */}
    <path d="M174 166C178 156 188 156 192 166" stroke="#0B0B0B" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M224 166C228 156 238 156 242 166" stroke="#0B0B0B" strokeWidth="3.5" strokeLinecap="round" />

    {/* Nose */}
    <path d="M206 164L198 184L210 186" stroke="#0B0B0B" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />

    {/* Eyebrows */}
    <path d="M172 148L192 144" stroke="#0B0B0B" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M222 144L242 148" stroke="#0B0B0B" strokeWidth="3.5" strokeLinecap="round" />
  </svg>
);

export const AboutLaptopIllustration: React.FC = () => (
  <svg viewBox="0 0 420 420" fill="none" className="w-full h-full block" role="img" aria-label="创作者使用笔记本电脑工作插画">
    <circle cx="210" cy="210" r="204" fill="#F66C78" stroke="#0B0B0B" strokeWidth="4" />
    <clipPath id="aboutCircleClip">
      <circle cx="210" cy="210" r="202" />
    </clipPath>

    <g clipPath="url(#aboutCircleClip)">
      {/* Amber dotted sweater body */}
      <path
        d="M28 420C44 300 94 218 176 218C254 218 296 290 318 420H28Z"
        fill="#F7C644"
        stroke="#0B0B0B"
        strokeWidth="3.5"
      />
      {/* Polka dots */}
      <g fill="#F66C78">
        <circle cx="96" cy="284" r="6" />
        <circle cx="144" cy="264" r="6" />
        <circle cx="196" cy="278" r="6" />
        <circle cx="242" cy="262" r="6" />
        <circle cx="76" cy="340" r="6" />
        <circle cx="128" cy="322" r="6" />
        <circle cx="184" cy="340" r="6" />
        <circle cx="110" cy="382" r="6" />
        <circle cx="164" cy="388" r="6" />
        <circle cx="256" cy="374" r="6" />
      </g>

      {/* Sweater sleeve */}
      <path
        d="M54 388L142 308L188 338L108 420H54V388Z"
        fill="#F7C644"
        stroke="#0B0B0B"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />

      {/* Collar */}
      <rect x="134" y="196" width="76" height="34" rx="14" fill="#F7C644" stroke="#0B0B0B" strokeWidth="3.5" />

      {/* Neck */}
      <rect x="156" y="172" width="32" height="28" fill="#FFFFFF" stroke="#0B0B0B" strokeWidth="3.5" />

      {/* Ear */}
      <circle cx="136" cy="144" r="16" fill="#FFFFFF" stroke="#0B0B0B" strokeWidth="3.5" />

      {/* Head */}
      <rect x="142" y="92" width="84" height="92" rx="40" fill="#FFFFFF" stroke="#0B0B0B" strokeWidth="3.5" />

      {/* Beard */}
      <path
        d="M150 148C150 172 168 186 188 186C208 186 226 172 226 148C214 158 198 156 186 152C176 148 164 156 150 148Z"
        fill="#0B0B0B"
      />
      <path d="M180 164C186 172 198 172 204 164H180Z" fill="#FFFFFF" />

      {/* Hair */}
      <path
        d="M140 132C136 106 152 84 184 82C212 80 232 96 230 116C218 112 194 110 174 116C158 122 150 128 140 132Z"
        fill="#0B0B0B"
      />

      {/* Eyes & nose */}
      <circle cx="186" cy="134" r="3" fill="#0B0B0B" />
      <circle cx="212" cy="134" r="3" fill="#0B0B0B" />
      <path d="M200 130L206 144L198 146" stroke="#0B0B0B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

      {/* Hand typing */}
      <path
        d="M172 328C194 316 224 318 242 332C250 338 246 350 232 350H174L172 328Z"
        fill="#FFFFFF"
        stroke="#0B0B0B"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />

      {/* Laptop */}
      <path
        d="M276 254H416L396 364H212V352H258L276 254Z"
        fill="#0B0B0B"
        stroke="#0B0B0B"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="338" cy="306" r="15" stroke="#FFFFFF" strokeWidth="3" />
    </g>
  </svg>
);

export const ServiceIllustration: React.FC<{
  type: 'web' | 'uiux' | 'product' | 'research' | 'motion';
}> = ({ type }) => {
  if (type === 'web') {
    return (
      <svg viewBox="0 0 320 220" fill="none" className="w-full h-full" aria-hidden="true">
        <rect x="44" y="42" width="228" height="148" rx="14" fill="#0B0B0B" />
        <rect x="38" y="34" width="228" height="148" rx="14" fill="#FFFFFF" stroke="#0B0B0B" strokeWidth="3" />
        <line x1="38" y1="62" x2="266" y2="62" stroke="#0B0B0B" strokeWidth="2.5" />
        <circle cx="56" cy="48" r="4" fill="#F66C78" />
        <circle cx="70" cy="48" r="4" fill="#F7C644" />
        <circle cx="84" cy="48" r="4" fill="#84CC16" />
        {/* Left lines & CTA */}
        <line x1="58" y1="84" x2="116" y2="84" stroke="#0B0B0B" strokeWidth="3" strokeLinecap="round" />
        <line x1="58" y1="98" x2="132" y2="98" stroke="#0B0B0B" strokeWidth="3" strokeLinecap="round" />
        <line x1="58" y1="112" x2="104" y2="112" stroke="#0B0B0B" strokeWidth="3" strokeLinecap="round" />
        <rect x="58" y="124" width="44" height="14" rx="5" fill="#0B0B0B" />
        {/* Blue feature block */}
        <rect x="164" y="80" width="84" height="58" rx="10" fill="#4072F4" />
        <rect x="158" y="74" width="84" height="58" rx="10" stroke="#0B0B0B" strokeWidth="3" />
        {/* 3 small columns */}
        <circle cx="82" cy="156" r="8" fill="#FFFFFF" stroke="#0B0B0B" strokeWidth="2.5" />
        <circle cx="152" cy="156" r="8" fill="#4072F4" stroke="#0B0B0B" strokeWidth="2.5" />
        <circle cx="222" cy="156" r="8" fill="#FFFFFF" stroke="#0B0B0B" strokeWidth="2.5" />
        <line x1="66" y1="172" x2="98" y2="172" stroke="#0B0B0B" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="136" y1="172" x2="168" y2="172" stroke="#0B0B0B" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="206" y1="172" x2="238" y2="172" stroke="#0B0B0B" strokeWidth="2.5" strokeLinecap="round" />
        {/* Cursor arrow */}
        <path
          d="M236 126L282 146L262 156L252 178L236 126Z"
          fill="#F7C644"
          stroke="#0B0B0B"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (type === 'uiux') {
    return (
      <svg viewBox="0 0 320 220" fill="none" className="w-full h-full" aria-hidden="true">
        {/* Bounding frame */}
        <rect x="86" y="20" width="148" height="180" stroke="#0B0B0B" strokeWidth="2.5" />
        {/* Phone body shadow + frame */}
        <rect x="114" y="34" width="100" height="158" rx="16" fill="#0B0B0B" />
        <rect x="108" y="28" width="100" height="158" rx="16" fill="#FFFFFF" stroke="#0B0B0B" strokeWidth="3" />
        <circle cx="126" cy="46" r="6" fill="#F66C78" stroke="#0B0B0B" strokeWidth="2.5" />
        <line x1="138" y1="46" x2="164" y2="46" stroke="#0B0B0B" strokeWidth="2.5" strokeLinecap="round" />
        {/* Coral card */}
        <rect x="104" y="68" width="108" height="42" rx="8" fill="#F66C78" />
        <rect x="98" y="62" width="108" height="42" rx="8" stroke="#0B0B0B" strokeWidth="3" />
        {/* Sub grid */}
        <rect x="120" y="130" width="36" height="38" rx="6" fill="#FFFFFF" stroke="#0B0B0B" strokeWidth="2.5" />
        <circle cx="138" cy="149" r="7" fill="#F66C78" />
        <path d="M138 145V153M134 149H142" stroke="#0B0B0B" strokeWidth="2" strokeLinecap="round" />
        <rect x="164" y="130" width="36" height="38" rx="6" fill="#FFFFFF" stroke="#0B0B0B" strokeWidth="2.5" />
        {/* Corner resize nodes */}
        <rect x="78" y="12" width="16" height="16" rx="4" fill="#5E4AF4" stroke="#0B0B0B" strokeWidth="2.5" />
        <rect x="226" y="12" width="16" height="16" rx="4" fill="#5E4AF4" stroke="#0B0B0B" strokeWidth="2.5" />
        <rect x="78" y="192" width="16" height="16" rx="4" fill="#5E4AF4" stroke="#0B0B0B" strokeWidth="2.5" />
        <rect x="226" y="192" width="16" height="16" rx="4" fill="#5E4AF4" stroke="#0B0B0B" strokeWidth="2.5" />
      </svg>
    );
  }

  if (type === 'product') {
    return (
      <svg viewBox="0 0 320 220" fill="none" className="w-full h-full" aria-hidden="true">
        {/* Watch body */}
        <path d="M96 36C96 28 102 22 110 22H154C162 22 168 28 168 36L176 58H88L96 36Z" fill="#FFFFFF" stroke="#0B0B0B" strokeWidth="3" />
        <path d="M88 162H176L168 184C168 192 162 198 154 198H110C102 198 96 192 96 184L88 162Z" fill="#FFFFFF" stroke="#0B0B0B" strokeWidth="3" />
        <rect x="76" y="54" width="112" height="112" rx="28" fill="#FFFFFF" stroke="#0B0B0B" strokeWidth="3.5" />
        <rect x="188" y="88" width="8" height="24" rx="4" fill="#0B0B0B" />
        <circle cx="98" cy="76" r="7" fill="#9AE654" stroke="#0B0B0B" strokeWidth="2.5" />
        <line x1="114" y1="74" x2="152" y2="74" stroke="#0B0B0B" strokeWidth="3" strokeLinecap="round" />
        <line x1="114" y1="84" x2="140" y2="84" stroke="#0B0B0B" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="96" y="102" width="76" height="44" rx="8" fill="#9AE654" />
        <rect x="92" y="96" width="76" height="44" rx="8" stroke="#0B0B0B" strokeWidth="3" />
        {/* Precision ruler */}
        <rect x="218" y="42" width="46" height="148" rx="8" fill="#0B0B0B" />
        <rect x="212" y="36" width="46" height="148" rx="8" fill="#FFFFFF" stroke="#0B0B0B" strokeWidth="3" />
        {[52, 66, 80, 94, 108, 122, 136, 150, 164].map((y, idx) => (
          <line
            key={y}
            x1="212"
            y1={y}
            x2={idx % 2 === 0 ? 232 : 224}
            y2={y}
            stroke={idx % 2 === 0 ? '#0B0B0B' : '#F7C644'}
            strokeWidth="3"
            strokeLinecap="round"
          />
        ))}
      </svg>
    );
  }

  if (type === 'research') {
    return (
      <svg viewBox="0 0 320 220" fill="none" className="w-full h-full" aria-hidden="true">
        {/* Main Persona Card */}
        <rect x="108" y="28" width="112" height="168" rx="14" fill="#0B0B0B" />
        <rect x="100" y="20" width="112" height="168" rx="14" fill="#FFFFFF" stroke="#0B0B0B" strokeWidth="3" />
        <circle cx="158" cy="60" r="26" fill="#F7C644" />
        <circle cx="154" cy="56" r="24" stroke="#0B0B0B" strokeWidth="3" />
        <circle cx="154" cy="48" r="8" stroke="#0B0B0B" strokeWidth="2.5" />
        <path d="M138 72C140 62 168 62 170 72" stroke="#0B0B0B" strokeWidth="2.5" strokeLinecap="round" />
        {/* Checklist rows */}
        <circle cx="118" cy="116" r="6" fill="#F7C644" stroke="#0B0B0B" strokeWidth="2.5" />
        <line x1="132" y1="116" x2="192" y2="116" stroke="#0B0B0B" strokeWidth="3" strokeLinecap="round" />
        <circle cx="118" cy="138" r="6" fill="#FFFFFF" stroke="#0B0B0B" strokeWidth="2.5" />
        <line x1="132" y1="138" x2="184" y2="138" stroke="#0B0B0B" strokeWidth="3" strokeLinecap="round" />
        <circle cx="118" cy="160" r="6" fill="#F7C644" stroke="#0B0B0B" strokeWidth="2.5" />
        <line x1="132" y1="160" x2="190" y2="160" stroke="#0B0B0B" strokeWidth="3" strokeLinecap="round" />
        {/* Left mini user card */}
        <rect x="38" y="42" width="46" height="46" rx="10" fill="#0B0B0B" />
        <rect x="34" y="38" width="46" height="46" rx="10" fill="#FFFFFF" stroke="#0B0B0B" strokeWidth="2.5" />
        <circle cx="57" cy="54" r="7" stroke="#4072F4" strokeWidth="2.5" />
        <path d="M45 74C46 66 68 66 69 74" stroke="#0B0B0B" strokeWidth="2.5" strokeLinecap="round" />
        {/* Right mini user card */}
        <rect x="236" y="138" width="46" height="46" rx="10" fill="#0B0B0B" />
        <rect x="232" y="134" width="46" height="46" rx="10" fill="#FFFFFF" stroke="#0B0B0B" strokeWidth="2.5" />
        <circle cx="255" cy="150" r="7" stroke="#4072F4" strokeWidth="2.5" />
        <path d="M243 170C244 162 266 162 267 170" stroke="#0B0B0B" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 320 220" fill="none" className="w-full h-full" aria-hidden="true">
      {/* Main motion window */}
      <rect x="82" y="34" width="184" height="156" rx="14" fill="#0B0B0B" />
      <rect x="74" y="26" width="184" height="156" rx="14" fill="#FFFFFF" stroke="#0B0B0B" strokeWidth="3" />
      {/* Indigo player box */}
      <rect x="106" y="48" width="166" height="82" rx="10" fill="#5E4AF4" />
      <rect x="98" y="40" width="166" height="82" rx="10" stroke="#0B0B0B" strokeWidth="3" />
      <circle cx="181" cy="81" r="19" fill="#FFFFFF" stroke="#0B0B0B" strokeWidth="3" />
      <path d="M177 73L190 81L177 89V73Z" fill="#0B0B0B" />
      {/* Timeline sliders */}
      <line x1="126" y1="146" x2="236" y2="146" stroke="#4072F4" strokeWidth="3" strokeLinecap="round" />
      <rect x="164" y="138" width="12" height="16" rx="3" fill="#5E4AF4" stroke="#0B0B0B" strokeWidth="2.5" />
      <line x1="126" y1="164" x2="236" y2="164" stroke="#F66C78" strokeWidth="3" strokeLinecap="round" />
      <rect x="206" y="156" width="12" height="16" rx="3" fill="#F66C78" stroke="#0B0B0B" strokeWidth="2.5" />
      {/* Bezier curve box */}
      <rect x="34" y="68" width="84" height="84" rx="12" fill="#0B0B0B" />
      <rect x="28" y="62" width="84" height="84" rx="12" fill="#FFFFFF" stroke="#0B0B0B" strokeWidth="3" />
      <path d="M46 128C70 128 68 80 94 80" stroke="#0B0B0B" strokeWidth="3" strokeLinecap="round" />
      <rect x="40" y="122" width="12" height="12" rx="3" fill="#F66C78" stroke="#0B0B0B" strokeWidth="2.5" />
      <rect x="88" y="74" width="12" height="12" rx="3" fill="#F66C78" stroke="#0B0B0B" strokeWidth="2.5" />
    </svg>
  );
};

export const NewsletterEnvelopeIllustration: React.FC<{ className?: string }> = ({
  className = 'w-14 h-14',
}) => (
  <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
    <path d="M10 24L32 10L54 24V52H10V24Z" fill="#F7C644" stroke="#0B0B0B" strokeWidth="3" strokeLinejoin="round" />
    <rect x="16" y="12" width="32" height="28" rx="4" fill="#FFFFFF" stroke="#0B0B0B" strokeWidth="3" />
    <circle cx="24" cy="21" r="2.5" fill="#F66C78" />
    <line x1="30" y1="21" x2="42" y2="21" stroke="#0B0B0B" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="24" cy="29" r="2.5" fill="#4072F4" />
    <line x1="30" y1="29" x2="40" y2="29" stroke="#0B0B0B" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M10 26L32 40L54 26V52H10V26Z" fill="#FFFFFF" stroke="#0B0B0B" strokeWidth="3" strokeLinejoin="round" />
    <path d="M10 52L26 38M54 52L38 38" stroke="#0B0B0B" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

export const PortfolioMockupIllustration: React.FC<{
  type: 'studio' | 'venture' | 'bilibili' | 'xiaohongshu';
}> = ({ type }) => {
  if (type === 'bilibili' || type === 'studio') {
    const accent = type === 'bilibili' ? '#5E4AF4' : '#4072F4';
    return (
      <svg viewBox="0 0 420 290" fill="none" className="w-full h-auto max-w-[380px] mx-auto" aria-hidden="true">
        {/* Laptop base shadow & body */}
        <rect x="44" y="42" width="338" height="196" rx="14" fill="#0B0B0B" />
        <rect x="38" y="34" width="338" height="196" rx="14" fill="#FFFFFF" stroke="#0B0B0B" strokeWidth="3.5" />
        {/* Left sidebar */}
        <line x1="112" y1="34" x2="112" y2="230" stroke="#0B0B0B" strokeWidth="2.5" />
        <circle cx="64" cy="60" r="8" fill={accent} stroke="#0B0B0B" strokeWidth="2.5" />
        <line x1="78" y1="60" x2="98" y2="60" stroke="#0B0B0B" strokeWidth="2.5" strokeLinecap="round" />
        {[96, 120, 144, 168].map((y) => (
          <g key={y}>
            <circle cx="64" cy={y} r="7" stroke="#0B0B0B" strokeWidth="2.5" />
            <line x1="78" y1={y} x2="96" y2={y} stroke="#0B0B0B" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        ))}
        {/* Main video player */}
        <rect x="132" y="54" width="146" height="92" rx="10" fill={accent} stroke="#0B0B0B" strokeWidth="3" />
        <circle cx="205" cy="100" r="18" fill="#FFFFFF" stroke="#0B0B0B" strokeWidth="3" />
        <path d="M200 92L214 100L200 108V92Z" fill="#0B0B0B" />
        {/* Below video meta */}
        <circle cx="142" cy="172" r="9" stroke="#0B0B0B" strokeWidth="2.5" />
        <line x1="158" y1="168" x2="210" y2="168" stroke="#0B0B0B" strokeWidth="3" strokeLinecap="round" />
        <line x1="158" y1="178" x2="196" y2="178" stroke="#0B0B0B" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="234" y="162" width="44" height="18" rx="5" fill={accent} stroke="#0B0B0B" strokeWidth="2.5" />
        {/* Right playlist */}
        <line x1="294" y1="34" x2="294" y2="230" stroke="#0B0B0B" strokeWidth="2.5" />
        {[64, 96, 128, 160].map((y, idx) => (
          <g key={y}>
            <circle cx="310" cy={y} r="5" fill={idx === 0 ? '#F66C78' : '#FFFFFF'} stroke="#0B0B0B" strokeWidth="2" />
            <line x1="322" y1={y - 3} x2="356" y2={y - 3} stroke="#0B0B0B" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="322" y1={y + 6} x2="346" y2={y + 6} stroke="#0B0B0B" strokeWidth="2" strokeLinecap="round" />
          </g>
        ))}
        <rect x="308" y="192" width="52" height="18" rx="4" stroke="#0B0B0B" strokeWidth="2.5" />
        {/* Laptop keyboard base */}
        <rect x="18" y="230" width="384" height="20" rx="8" fill="#0B0B0B" />
        <rect x="14" y="226" width="384" height="18" rx="8" fill="#FFFFFF" stroke="#0B0B0B" strokeWidth="3.5" />
        <rect x="176" y="226" width="60" height="7" rx="3" stroke="#0B0B0B" strokeWidth="2.5" />
      </svg>
    );
  }

  if (type === 'xiaohongshu') {
    return (
      <svg viewBox="0 0 420 290" fill="none" className="w-full h-auto max-w-[360px] mx-auto" aria-hidden="true">
        {/* Two staggered editorial cards */}
        <rect x="66" y="42" width="136" height="206" rx="18" fill="#0B0B0B" />
        <rect x="58" y="34" width="136" height="206" rx="18" fill="#FFFFFF" stroke="#0B0B0B" strokeWidth="3.5" />
        <rect x="74" y="50" width="104" height="106" rx="10" fill="#F7C644" stroke="#0B0B0B" strokeWidth="3" />
        <circle cx="126" cy="103" r="24" fill="#FFFFFF" stroke="#0B0B0B" strokeWidth="3" />
        <path d="M116 103L123 110L138 95" stroke="#0B0B0B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <line x1="76" y1="176" x2="168" y2="176" stroke="#0B0B0B" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="76" y1="192" x2="148" y2="192" stroke="#0B0B0B" strokeWidth="3" strokeLinecap="round" />
        <circle cx="84" cy="216" r="8" fill="#F66C78" stroke="#0B0B0B" strokeWidth="2.5" />
        <line x1="100" y1="216" x2="140" y2="216" stroke="#0B0B0B" strokeWidth="2.5" strokeLinecap="round" />

        {/* Second front card */}
        <rect x="224" y="58" width="136" height="196" rx="18" fill="#0B0B0B" />
        <rect x="216" y="50" width="136" height="196" rx="18" fill="#FFFFFF" stroke="#0B0B0B" strokeWidth="3.5" />
        <rect x="232" y="66" width="104" height="92" rx="10" fill="#4072F4" stroke="#0B0B0B" strokeWidth="3" />
        <rect x="248" y="82" width="32" height="32" rx="6" fill="#FFFFFF" stroke="#0B0B0B" strokeWidth="2.5" />
        <rect x="288" y="82" width="32" height="60" rx="6" fill="#F7C644" stroke="#0B0B0B" strokeWidth="2.5" />
        <line x1="234" y1="178" x2="328" y2="178" stroke="#0B0B0B" strokeWidth="3.5" strokeLinecap="round" />
        <line x1="234" y1="194" x2="306" y2="194" stroke="#0B0B0B" strokeWidth="3" strokeLinecap="round" />
        <circle cx="242" cy="220" r="8" fill="#F7C644" stroke="#0B0B0B" strokeWidth="2.5" />
        <line x1="258" y1="220" x2="304" y2="220" stroke="#0B0B0B" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 420 290" fill="none" className="w-full h-auto max-w-[380px] mx-auto" aria-hidden="true">
      <rect x="46" y="42" width="336" height="206" rx="18" fill="#0B0B0B" />
      <rect x="38" y="34" width="336" height="206" rx="18" fill="#FFFFFF" stroke="#0B0B0B" strokeWidth="3.5" />
      <line x1="38" y1="68" x2="374" y2="68" stroke="#0B0B0B" strokeWidth="2.5" />
      <circle cx="62" cy="51" r="5" fill="#F66C78" stroke="#0B0B0B" strokeWidth="2" />
      <circle cx="80" cy="51" r="5" fill="#F7C644" stroke="#0B0B0B" strokeWidth="2" />
      <circle cx="98" cy="51" r="5" fill="#84CC16" stroke="#0B0B0B" strokeWidth="2" />
      {/* Editorial Article Blocks */}
      <rect x="64" y="90" width="128" height="122" rx="12" fill="#5E4AF4" stroke="#0B0B0B" strokeWidth="3" />
      <circle cx="96" cy="122" r="14" fill="#FFFFFF" stroke="#0B0B0B" strokeWidth="2.5" />
      <line x1="82" y1="158" x2="170" y2="158" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
      <line x1="82" y1="176" x2="150" y2="176" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />

      <rect x="210" y="90" width="138" height="54" rx="10" fill="#F2F2EF" stroke="#0B0B0B" strokeWidth="2.5" />
      <line x1="226" y1="110" x2="322" y2="110" stroke="#0B0B0B" strokeWidth="3" strokeLinecap="round" />
      <line x1="226" y1="126" x2="296" y2="126" stroke="#0B0B0B" strokeWidth="2.5" strokeLinecap="round" />

      <rect x="210" y="158" width="138" height="54" rx="10" fill="#F66C78" stroke="#0B0B0B" strokeWidth="2.5" />
      <line x1="226" y1="178" x2="316" y2="178" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      <line x1="226" y1="194" x2="288" y2="194" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
};
