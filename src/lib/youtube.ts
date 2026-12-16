const ID = /^[\w-]{11}$/;

/** Pulls the video ID out of any common YouTube URL, or accepts a bare ID. */
export function youtubeId(input?: string): string | null {
  if (!input) return null;
  const value = input.trim();
  if (ID.test(value)) return value;

  try {
    const url = new URL(value);
    const host = url.hostname.replace(/^(www|m|music)\./, "");
    const parts = url.pathname.split("/").filter(Boolean);
    let id: string | null | undefined;

    if (host === "youtu.be") id = parts[0];
    else if (host === "youtube.com" || host === "youtube-nocookie.com")
      id = ["shorts", "embed", "live"].includes(parts[0])
        ? parts[1]
        : url.searchParams.get("v");

    return id && ID.test(id) ? id : null;
  } catch {
    return null;
  }
}
