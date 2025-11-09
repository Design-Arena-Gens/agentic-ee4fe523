import Image from "next/image";

const flavorPalette = [
  {
    name: "Lemon-Lime",
    hex: "#D3F36F",
    notes: "Crisp citrus lift with a soft herbaceous finish.",
    pairing: "Pairs with mint aqua accents for effervescence."
  },
  {
    name: "Berry Burst",
    hex: "#9A7BFF",
    notes: "Lush field-picked berries with a calm floral hum.",
    pairing: "Blends with mist gray for smooth sophistication."
  },
  {
    name: "Golden Mango",
    hex: "#FFCF6F",
    notes: "Sun-warmed tropical with a velvety roundness.",
    pairing: "Touches of tangerine spark the juicy twist."
  },
  {
    name: "Cola Ember",
    hex: "#5C3A2E",
    notes: "Classic caramel depth, rebalanced with light fizz.",
    pairing: "Aqua highlights keep the profile feeling airy."
  },
  {
    name: "Watermelon Drift",
    hex: "#FF6F88",
    notes: "Bright melon cloud that finishes refreshingly dry.",
    pairing: "Neutral off-white keeps it grounded and pure."
  }
];

const pillars = [
  {
    title: "Purity in Motion",
    description:
      "A clean bottle silhouette and subtle twist-cap iconography capture the release of crisp flavor, never feeling crowded or forced."
  },
  {
    title: "Confident Simplicity",
    description:
      "Typography balances geometric precision with welcoming warmth, projecting a premium yet approachable tone for everyday refreshment."
  },
  {
    title: "Flavor-Led System",
    description:
      "A disciplined neutral framework supports expressive but measured flavor colors, ensuring every variant feels unquestionably TwistUp."
  }
];

const brandVoice = [
  {
    headline: "Speak Fresh, Stay Grounded",
    bullets: [
      "Short, confident sentences.",
      "Verb-driven phrasing that hints at movement.",
      "Limit exclamations; let the freshness speak for itself."
    ]
  },
  {
    headline: "Invite the Twist",
    bullets: [
      "Highlight the twist-cap ritual as a sensorial moment.",
      "Use tactile vocabulary: snap, release, unveil.",
      "Balance enthusiasm with considered calm."
    ]
  },
  {
    headline: "Flavor, Elevated",
    bullets: [
      "Describe flavor layers the way a perfumer would.",
      "Anchor tasting notes in real ingredients.",
      "Close with how it leaves you feeling: bright, balanced, composed."
    ]
  }
];

const touchpoints = [
  {
    title: "Packaging",
    items: [
      "Velvety matte bottle with translucent window band.",
      "Embossed twist-arrow icon that aligns with cap ridges.",
      "Flavor ribbon hugging the lower third for shelf recognition."
    ]
  },
  {
    title: "Digital",
    items: [
      "Breathable layouts, generous white space, and floating gradient mists.",
      "Micro-interactions mimic the twist motion with gentle rotations.",
      "Flavor finder guided by color-coded glows and tasting notes."
    ]
  },
  {
    title: "Experiential",
    items: [
      "Pop-up tasting bar with circular tasting mats and twist ritual demos.",
      "Scent diffusers release subtle flavor cues as the cap turns.",
      "Ambient soundscape layers soft carbonated effervescence."
    ]
  }
];

function PaletteSwatch({
  label,
  hex,
  description
}: {
  label: string;
  hex: string;
  description: string;
}) {
  return (
    <div className="flex flex-col gap-3 rounded-3xl border border-white/40 bg-white/70 p-6 shadow-sm backdrop-blur">
      <div
        className="h-20 w-full rounded-2xl"
        style={{ backgroundColor: hex }}
        aria-hidden
      />
      <div className="flex items-center justify-between text-sm uppercase tracking-[0.2em] text-neutral-charcoal/70">
        <span>{label}</span>
        <span>{hex}</span>
      </div>
      <p className="text-sm leading-relaxed text-neutral-charcoal/80">
        {description}
      </p>
    </div>
  );
}

export default function Page() {
  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-20 px-6 py-12 md:px-10 md:py-16">
      <section className="grid gap-16 lg:grid-cols-[1.2fr,0.8fr] lg:items-center">
        <div className="space-y-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-neutral-charcoal/15 bg-white/70 px-4 py-2 text-xs uppercase tracking-[0.3em] text-neutral-charcoal/60 backdrop-blur">
            TwistUp Brand System
          </div>
          <h1 className="font-display text-5xl leading-tight text-neutral-charcoal md:text-6xl">
            Clean motion. Fresh confidence. Flavor, with a twist.
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-neutral-charcoal/80">
            TwistUp reimagines everyday refreshment through a refined twist-cap
            ritual. The identity pairs airy neutrals with crisp aqua and hints
            of tangerine warmth to capture purity, innovation, and taste without
            ever feeling loud.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <div className="rounded-full border border-neutral-charcoal/10 bg-neutral-charcoal/90 px-6 py-3 text-sm uppercase tracking-[0.2em] text-neutral-base">
              Tagline: Twist into brightness.
            </div>
            <div className="rounded-full border border-neutral-charcoal/10 bg-white/80 px-6 py-3 text-sm uppercase tracking-[0.2em] text-neutral-charcoal/80">
              Core values: Pure · Balanced · Lively · Assured
            </div>
          </div>
        </div>
        <div className="relative flex justify-center">
          <div className="relative h-80 w-64 rounded-[2.5rem] bg-gradient-to-br from-neutral-base via-white to-neutral-base shadow-[0_30px_60px_rgba(43,46,50,0.18)]">
            <div className="absolute inset-x-8 top-10 flex justify-between text-[0.55rem] uppercase tracking-[0.4em] text-neutral-charcoal/50">
              <span>Twist Indicator</span>
              <span>Open Fresh</span>
            </div>
            <div className="absolute left-1/2 top-14 h-24 w-24 -translate-x-1/2 rounded-full border border-accent-mint/60 bg-accent-mint/30 shadow-[0_10px_30px_rgba(118,216,197,0.35)]" />
            <div className="absolute inset-x-9 top-36 rounded-[1.2rem] bg-white/80 p-5 shadow-[0_15px_40px_rgba(43,46,50,0.12)] backdrop-blur">
              <div className="flex items-center justify-between">
                <span className="font-display text-xl text-neutral-charcoal">
                  TwistUp
                </span>
                <span className="rounded-full border border-accent-mint/50 px-3 py-1 text-[0.6rem] uppercase tracking-[0.3em] text-accent-mint/80">
                  Mint Aqua
                </span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-neutral-charcoal/60">
                Release the crisp. Carbonation unlocks with a soft twist,
                delivering a lifted finish without unnecessary sweetness.
              </p>
            </div>
            <div className="absolute inset-x-12 bottom-12 rounded-3xl border border-neutral-charcoal/10 bg-white/70 p-5 text-center text-xs uppercase tracking-[0.25em] text-neutral-charcoal/60">
              Subtle motion cues wrap the vessel,
              <br />
              guiding the twist ritual.
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-10 rounded-4xl border border-white/50 bg-white/70 p-10 shadow-lg backdrop-blur md:grid-cols-3">
        {pillars.map((pillar) => (
          <div key={pillar.title} className="space-y-4">
            <h2 className="font-display text-2xl text-neutral-charcoal">
              {pillar.title}
            </h2>
            <p className="text-sm leading-relaxed text-neutral-charcoal/70">
              {pillar.description}
            </p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.6fr,1.4fr]">
        <div className="rounded-4xl border border-neutral-charcoal/10 bg-neutral-charcoal px-8 py-10 text-neutral-base shadow-lg">
          <span className="text-xs uppercase tracking-[0.4em] text-neutral-base/60">
            Core Mark
          </span>
          <h2 className="mt-6 font-display text-3xl">TwistUp Logotype</h2>
          <p className="mt-4 text-sm leading-relaxed text-neutral-base/70">
            The logo is built from a custom-modified geometric sans. Clean
            strokes sit on a stable baseline while the “U” receives a lifted
            diagonal notch, nodding to the twist action. A micro rotation is
            applied to a circular accent to imply motion without literal arrows.
          </p>
          <div className="relative mt-10 flex items-center justify-center rounded-3xl bg-neutral-base/10 py-12">
            <div className="relative flex flex-col items-center gap-6">
              <span className="font-display text-4xl tracking-[0.08em] text-neutral-base">
                Twist<span className="text-accent-mint">U</span>p
              </span>
              <div className="flex items-center gap-4 text-[0.6rem] uppercase tracking-[0.4em] text-neutral-base/60">
                <span>Primary</span>
                <span className="h-px w-16 bg-neutral-base/20" />
                <span>Wordmark</span>
              </div>
              <div className="absolute -top-8 right-12 h-12 w-12 -rotate-12 rounded-full border border-accent-mint/50 bg-accent-mint/25 shadow-[0_10px_25px_rgba(118,216,197,0.3)]" />
            </div>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <PaletteSwatch
            label="Off-White Canvas"
            hex="#F7F5F1"
            description="Primary background; keeps the system breathable and velvety."
          />
          <PaletteSwatch
            label="Mist Gray"
            hex="#E5E7EA"
            description="Structural divider tone for UI, packaging panels, and data."
          />
          <PaletteSwatch
            label="Charcoal Core"
            hex="#2B2E32"
            description="Typographic anchor. Projects confidence without feeling heavy."
          />
          <PaletteSwatch
            label="Mint Aqua Accent"
            hex="#76D8C5"
            description="Signature highlight capturing hydration, clarity, and the twist."
          />
          <PaletteSwatch
            label="Tangerine Pulse"
            hex="#FF9A57"
            description="Measured warmth for emphasis moments and flavor punctuations."
          />
          <div className="flex flex-col gap-3 rounded-3xl border border-white/40 bg-white/80 p-6 shadow-sm backdrop-blur md:col-span-2">
            <span className="text-xs uppercase tracking-[0.35em] text-neutral-charcoal/60">
              Typography System
            </span>
            <div className="font-display text-3xl text-neutral-charcoal">
              Syne — headlines, packaging logotype, ritual cues
            </div>
            <div className="text-sm leading-relaxed text-neutral-charcoal/70">
              Plus Jakarta Sans — product storytelling, interface text, flavor
              notes. Spacing rules favor 1.6 line-height, extended tracking on
              navigational elements, and bold/regular pairing.
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-4xl border border-white/60 bg-white/80 p-10 shadow-lg backdrop-blur">
        <div className="flex flex-col gap-16 lg:flex-row">
          <div className="flex-1 space-y-6">
            <span className="text-xs uppercase tracking-[0.4em] text-neutral-charcoal/50">
              Flavor Language
            </span>
            <h2 className="font-display text-3xl text-neutral-charcoal">
              Flavor-coded accents broaden the system without losing the TwistUp
              core.
            </h2>
            <p className="text-sm leading-relaxed text-neutral-charcoal/70">
              Each flavor receives a spotlight tone paired with the consistent
              neutral shell. The palette remains airy by introducing color as
              gradients, rings, and lower-third ribbons instead of full floods.
            </p>
            <div className="space-y-6">
              {flavorPalette.map((flavor) => (
                <div
                  key={flavor.name}
                  className="grid gap-4 rounded-3xl border border-neutral-charcoal/10 bg-white/70 p-6 shadow-sm md:grid-cols-[120px,1fr]"
                >
                  <div>
                    <div
                      className="h-20 w-full rounded-2xl shadow-inner"
                      style={{ backgroundColor: flavor.hex }}
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-neutral-charcoal/60">
                      <span>{flavor.name}</span>
                      <span>{flavor.hex}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-neutral-charcoal/70">
                      {flavor.notes}
                    </p>
                    <p className="text-xs uppercase tracking-[0.25em] text-neutral-charcoal/50">
                      {flavor.pairing}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 rounded-3xl border border-neutral-charcoal/10 bg-neutral-base/70 p-8 shadow-inner">
            <span className="text-xs uppercase tracking-[0.4em] text-neutral-charcoal/50">
              Motion Study
            </span>
            <h3 className="mt-4 font-display text-2xl text-neutral-charcoal">
              The Twist Arc
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-neutral-charcoal/70">
              A quarter-circle path is the hero motion motif. Use it for divider
              reveals, button hover states, and micro-animations that guide the
              eye. Movement is smooth, easing in and out, never jittery.
            </p>
            <div className="relative mt-10 grid grid-cols-2 gap-4">
              <div className="rounded-3xl border border-neutral-charcoal/10 bg-white/90 p-6 text-neutral-charcoal">
                <span className="text-[0.55rem] uppercase tracking-[0.4em] text-neutral-charcoal/60">
                  UI Hover
                </span>
                <p className="mt-4 text-sm leading-relaxed">
                  Button border animates along the twist arc; copy fades from
                  70% to 100% opacity in phase.
                </p>
              </div>
              <div className="rounded-3xl border border-neutral-charcoal/10 bg-white/90 p-6 text-neutral-charcoal">
                <span className="text-[0.55rem] uppercase tracking-[0.4em] text-neutral-charcoal/60">
                  Packaging Foil
                </span>
                <p className="mt-4 text-sm leading-relaxed">
                  Semi-gloss arc wraps cap shoulder; breaks at seams to hint at
                  twist direction.
                </p>
              </div>
              <div className="relative col-span-2 flex items-center justify-center rounded-3xl border border-neutral-charcoal/10 bg-neutral-charcoal/95 py-12">
                <div className="relative h-40 w-40">
                  <div className="absolute inset-0 rounded-full border border-neutral-base/10" />
                  <div className="absolute inset-[18%] rounded-full border border-accent-mint/50" />
                  <div className="absolute inset-[35%] rounded-full border border-neutral-base/10" />
                  <div className="absolute left-1/2 top-1/2 h-3 w-32 -translate-y-1/2 origin-left rounded-full bg-accent-mint" />
                  <div className="absolute right-[10%] top-[15%] h-10 w-10 rotate-12 rounded-2xl bg-accent-tangerine/70 blur-[1px]" />
                  <div className="absolute bottom-[12%] left-[14%] h-5 w-16 rounded-full bg-accent-mint/40 blur-xl" />
                </div>
              </div>
              <p className="col-span-2 text-center text-xs uppercase tracking-[0.3em] text-neutral-base/60">
                Slow, circular motion ensures the experience stays composed.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-[1.2fr,0.8fr]">
        <div className="rounded-4xl border border-white/50 bg-white/80 p-10 shadow-lg backdrop-blur">
          <span className="text-xs uppercase tracking-[0.4em] text-neutral-charcoal/50">
            Voice Guidelines
          </span>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {brandVoice.map((block) => (
              <div key={block.headline} className="space-y-3">
                <h3 className="font-display text-xl text-neutral-charcoal">
                  {block.headline}
                </h3>
                <ul className="space-y-2 text-sm text-neutral-charcoal/70">
                  {block.bullets.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-6 rounded-4xl border border-white/50 bg-white/80 p-10 shadow-lg backdrop-blur">
          <span className="text-xs uppercase tracking-[0.4em] text-neutral-charcoal/50">
            Sample Messaging
          </span>
          <div className="space-y-6">
            <div className="rounded-3xl border border-neutral-charcoal/10 bg-neutral-base/80 p-6 shadow-inner">
              <p className="text-sm uppercase tracking-[0.3em] text-neutral-charcoal/60">
                Launch Hero
              </p>
              <p className="mt-3 font-display text-2xl text-neutral-charcoal">
                Twist. Release. Rise with flavor that stays light on its feet.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-neutral-charcoal/70">
                One smooth turn unlocks a rush of mint aqua sparkle and citrus
                clarity. No syrups. No fillers. Just refreshment that keeps pace
                with you.
              </p>
            </div>
            <div className="rounded-3xl border border-neutral-charcoal/10 bg-neutral-base/80 p-6 shadow-inner">
              <p className="text-sm uppercase tracking-[0.3em] text-neutral-charcoal/60">
                Flavor Description
              </p>
              <p className="mt-3 font-display text-xl text-neutral-charcoal">
                Lemon-Lime: Zest drifts into cool garden mint, finishing with a
                clean mineral sparkle.
              </p>
            </div>
            <div className="rounded-3xl border border-neutral-charcoal/10 bg-neutral-base/80 p-6 shadow-inner">
              <p className="text-sm uppercase tracking-[0.3em] text-neutral-charcoal/60">
                CTA
              </p>
              <p className="mt-3 font-display text-xl text-neutral-charcoal">
                Twist into brightness
              </p>
              <p className="mt-3 text-sm leading-relaxed text-neutral-charcoal/70">
                A compact imperative that mirrors the brand name, nods to the
                ritual, and promises a fresh reward.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-10 lg:grid-cols-3">
        <div className="rounded-4xl border border-neutral-charcoal/10 bg-neutral-charcoal px-8 py-10 text-neutral-base shadow-lg">
          <span className="text-xs uppercase tracking-[0.4em] text-neutral-base/60">
            Iconography
          </span>
          <h3 className="mt-6 font-display text-2xl">
            Twist glyphs keep strokes minimal, ends rounded, and angles soft.
          </h3>
          <p className="mt-4 text-sm leading-relaxed text-neutral-base/70">
            Icons rely on 2pt strokes, corner radius 12pt, and live inside a
            24px grid. Motions revolve around quarter-turn rotations or vertical
            reveals aligned to the bottle silhouette.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-4 text-neutral-base/80">
            <div className="flex h-16 items-center justify-center rounded-2xl border border-neutral-base/15 bg-neutral-base/10 text-2xl">
              ↺
            </div>
            <div className="flex h-16 items-center justify-center rounded-2xl border border-neutral-base/15 bg-neutral-base/10 text-2xl">
              ⌒
            </div>
            <div className="flex h-16 items-center justify-center rounded-2xl border border-neutral-base/15 bg-neutral-base/10 text-2xl">
              ◔
            </div>
            <div className="flex h-16 items-center justify-center rounded-2xl border border-neutral-base/15 bg-neutral-base/10 text-2xl">
              ◴
            </div>
            <div className="flex h-16 items-center justify-center rounded-2xl border border-neutral-base/15 bg-neutral-base/10 text-2xl">
              ◎
            </div>
            <div className="flex h-16 items-center justify-center rounded-2xl border border-neutral-base/15 bg-neutral-base/10 text-2xl">
              ↻
            </div>
          </div>
        </div>
        <div className="rounded-4xl border border-white/70 bg-white/90 p-10 shadow-lg backdrop-blur">
          <span className="text-xs uppercase tracking-[0.4em] text-neutral-charcoal/50">
            Touchpoint Matrix
          </span>
          <div className="mt-8 space-y-6">
            {touchpoints.map((point) => (
              <div key={point.title} className="space-y-3">
                <h4 className="font-display text-xl text-neutral-charcoal">
                  {point.title}
                </h4>
                <ul className="space-y-2 text-sm text-neutral-charcoal/70">
                  {point.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-4xl border border-white/70 bg-white/90 p-10 shadow-lg backdrop-blur">
          <span className="text-xs uppercase tracking-[0.4em] text-neutral-charcoal/50">
            Texture & Pattern
          </span>
          <p className="mt-6 text-sm leading-relaxed text-neutral-charcoal/70">
            Hero pattern uses layered concentric arcs with transparent overlaps,
            repeated sparingly on packaging backs, shippers, and editorial
            spreads. Always maintain at least 60% neutral base so layouts never
            feel busy.
          </p>
          <div className="mt-8 grid gap-4">
            <div className="h-28 rounded-3xl border border-neutral-charcoal/10 bg-[radial-gradient(circle_at_20%_20%,rgba(118,216,197,0.35),transparent_55%),radial-gradient(circle_at_80%_30%,rgba(255,154,87,0.22),transparent_60%),linear-gradient(135deg,rgba(247,245,241,0.95),rgba(247,245,241,0.75))] shadow-inner" />
            <div className="h-28 rounded-3xl border border-neutral-charcoal/10 bg-[radial-gradient(circle_at_50%_50%,rgba(118,216,197,0.4),transparent_55%),radial-gradient(circle_at_40%_40%,rgba(255,154,87,0.18),transparent_60%),#f7f5f1] shadow-inner" />
            <div className="rounded-3xl border border-neutral-charcoal/10 bg-white/80 p-6 text-sm leading-relaxed text-neutral-charcoal/70">
              Use the pattern at 15% opacity behind product renders or as a
              reveal during scroll transitions.
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-4xl border border-neutral-charcoal/10 bg-neutral-charcoal px-10 py-14 text-neutral-base shadow-xl">
        <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-[0.4em] text-neutral-base/50">
              Launch Snapshot
            </span>
            <h3 className="font-display text-3xl">
              TwistUp
              <span className="text-accent-mint"> {"//"} </span>
              Flavor in motion.
            </h3>
            <p className="max-w-xl text-sm leading-relaxed text-neutral-base/70">
              A minimal, breathable ecosystem that captures the refreshing twist
              ritual. Keep compositions clean, let the neutrals lead, and use
              color as a precise accent. The result: an identity that feels
              modern, innovative, and effortlessly hydrating.
            </p>
          </div>
          <div className="flex flex-col gap-3 rounded-3xl border border-neutral-base/15 bg-neutral-base/10 px-8 py-6 text-sm uppercase tracking-[0.3em] text-neutral-base/70">
            <div>
              Primary Hashtag <span className="text-accent-mint">#TwistIntoBrightness</span>
            </div>
            <div>
              Icon Grid <span className="text-accent-mint">24px · 2pt · R12</span>
            </div>
            <div>
              Motion Easing <span className="text-accent-mint">Cubic 0.32, 0.72, 0, 1</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
