const photos = [
  {
    src: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAESKKxHJxAlhvzsXxT8GoUKDWRicDnhTiRFJuxKFtbcUwpMbdJ-pKAJQte2EZ5MfjMlmArccv7qIumFmZ4it6IaVS1AYRiY9cgo74D0h8VWBBId6Jd4-ereUPlddcAj95T-XUxMkA=w800-h600-k-no",
    alt: "ASWAD Care Services — handyman work Mississauga",
  },
  {
    src: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFGniiehXUoPYrzwb39xTuh11hTIWps5DvysocwzuVDjW09OcjlyiJe4ZIIYm_EgyZXVDFY55ZHn7k16hmIOzfti_2qm-8Xj1bD8EOs4HXL3fCiLMiuLC5SL_60snAr97ivrerL=w800-h600-k-no",
    alt: "ASWAD Care Services — painting and property maintenance GTA",
  },
  {
    src: "https://lh3.googleusercontent.com/gps-cs-s/APNQkAFvAGqQmnU1gNF15-gyc43BlVQC6wPTNzrP8dBkOR5RbnUA02R7CNSZBCJmqmp0qX-Kkm9d0iuG1jIfXnZYqAewdMgJQq9k9HxzN3uYKYO9SZV-ZqwHClY8d5X9DzOPmLXZ7HJ9=w800-h600-k-no",
    alt: "ASWAD Care Services — carpentry and home repair",
  },
];

const allPhotos = [...photos, ...photos, ...photos];

export default function PhotoMarquee() {
  return (
    <div
      className="py-10 overflow-hidden border-y"
      style={{ background: "var(--bg-raised)", borderColor: "var(--border)" }}
    >
      <div className="marquee-track" aria-hidden="true">
        {allPhotos.map((p, i) => (
          <div
            key={i}
            className="flex-shrink-0 mx-4 rounded-sm overflow-hidden"
            style={{ width: "360px", height: "230px", border: "1px solid var(--border)" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={p.src}
              alt={p.alt}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
