interface CreateFallbackCommunityAvatarInput {
  sourceImage: string;
  petName: string;
}

function toBadgeLabel(petName: string) {
  const trimmed = petName.trim();
  if (!trimmed) {
    return "宠友";
  }

  return trimmed.slice(0, 2);
}

export function createFallbackCommunityAvatar({
  sourceImage,
  petName,
}: CreateFallbackCommunityAvatarInput) {
  const badgeLabel = toBadgeLabel(petName);

  const svg = `
    <svg width="512" height="512" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="frame" x1="52" y1="44" x2="438" y2="460" gradientUnits="userSpaceOnUse">
          <stop stop-color="#7DD3C7" />
          <stop offset="1" stop-color="#F7B267" />
        </linearGradient>
        <clipPath id="avatarClip">
          <rect x="84" y="74" width="344" height="344" rx="120" />
        </clipPath>
      </defs>
      <rect x="16" y="16" width="480" height="480" rx="164" fill="#0D1B2A" />
      <rect x="36" y="36" width="440" height="440" rx="148" fill="url(#frame)" />
      <rect x="52" y="52" width="408" height="408" rx="132" fill="#10233A" />
      <g clip-path="url(#avatarClip)">
        <image href="${sourceImage}" x="72" y="62" width="368" height="368" preserveAspectRatio="xMidYMid slice" />
      </g>
      <rect x="110" y="374" width="292" height="76" rx="38" fill="rgba(6,16,28,0.78)" />
      <text x="256" y="422" text-anchor="middle" fill="#FFF7E8" font-size="42" font-family="Avenir Next, Trebuchet MS, sans-serif" font-weight="700">${badgeLabel}</text>
      <circle cx="388" cy="116" r="42" fill="#7DD3C7" fill-opacity="0.94" />
      <path d="M370 116l12 12 24-28" stroke="#0D1B2A" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  `.trim();

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}
