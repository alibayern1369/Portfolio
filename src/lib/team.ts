export interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
  links: { label: string; url: string }[];
}

export function safeTeamUrl(value: string): string {
  try {
    const url = new URL(value);
    return ["http:", "https:", "mailto:"].includes(url.protocol) ? value : "";
  } catch { return ""; }
}
