import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import coverAsset from "@/assets/storyteller-cover.png.asset.json";

const bookCover = coverAsset.url;
const forestMist = coverAsset.url;
import authorPhotoAsset from "@/assets/author.jpg.asset.json";
const authorPhoto = authorPhotoAsset.url;

const AMAZON_URL = "https://www.amazon.com/Storyteller-Alder-Creek-His-story/dp/B0HG3FDBCC/ref=sr_1_1?crid=189JKA695J8GP&dib=eyJ2IjoiMSJ9.I80HgP_1OUJ6a9EdELBSSA.qfwF-Pbww0hIH7c58isoNJk2vKTD6FG2aneVi3vvw9E&dib_tag=se&keywords=the+storyteller+from+alder+creek&qid=1788097301&sprefix=the+story+teller+form+al%2Caps%2C153&sr=8-1";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Storyteller from Alder Creek | Robert Patrick Strickler" },
      {
        name: "description",
        content:
          "A gripping novel inspired by a true, unsolved Michigan murder, penned by former investigative reporter Robert Patrick Strickler. Available on Amazon.",
      },
      {
        property: "og:title",
        content: "The Storyteller from Alder Creek | Robert Patrick Strickler",
      },
      {
        property: "og:description",
        content:
          "A forgotten crime. A cold river. A truth whispered from the past. The new novel from veteran journalist Robert Patrick Strickler.",
      },
      { property: "og:type", content: "book" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const NAV = [
  { label: "The Book", href: "#the-book" },
  { label: "About the Author", href: "#author" },
  { label: "Excerpt", href: "#excerpt" },
  { label: "Contact", href: "#contact" },
];

function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-background/90 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 md:px-8">
        <a
          href="#top"
          className="font-display text-[0.78rem] leading-tight tracking-[0.28em] text-foreground md:text-sm"
        >
          ROBERT PATRICK
          <span className="block text-gradient-gold">STRICKLER</span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-accent"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={AMAZON_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-gold px-4 py-2.5 text-[0.65rem] md:px-6 md:text-xs"
        >
          Buy on Amazon
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <img
        src={forestMist}
        alt="Mist rising off a dark river in a dense Michigan pine forest"
        width={1920}
        height={1280}
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-70"
      />
      <div className="absolute inset-0 -z-10 bg-forest" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="fade-up">
          <span className="eyebrow inline-flex items-center gap-2 rounded-full border border-border px-4 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            New Release
          </span>

          <h1 className="mt-7 font-display text-4xl leading-[1.12] text-foreground sm:text-5xl lg:text-[3.9rem]">
            A Forgotten Crime.
            <br />
             A Big River.
            <br />
            <span className="text-gradient-gold">A Truth Whispered from the Past.</span>
          </h1>

          <div className="rule-gold my-8 max-w-sm" />

          <p className="max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            <span className="font-display tracking-[0.12em] text-foreground">
              THE STORYTELLER FROM ALDER CREEK
            </span>{" "}
            — a gripping novel inspired by a true, unsolved mystery, penned by former investigative
            reporter Robert Patrick Strickler.
          </p>

          <div className="mt-10 flex flex-col items-start gap-4">
            <a
              href={AMAZON_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold px-8 py-4 text-sm"
            >
              🛒 Available Now on Amazon
            </a>
            <p className="text-xs tracking-[0.14em] text-muted-foreground uppercase">
              Available in Hardcover, Paperback, and Kindle
            </p>
          </div>
        </div>

        <div className="fade-up flex justify-center lg:justify-end">
          <img
            src={bookCover}
            alt="Hardcover edition of The Storyteller from Alder Creek by Robert Patrick Strickler"
            width={1024}
            height={1280}
            className="shadow-book w-[76%] max-w-md sm:w-[62%] lg:w-full"
          />
        </div>
      </div>
    </section>
  );
}

function Hook() {
  return (
    <section id="the-book" className="relative border-y border-border bg-card/40 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-14 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
          <div>
            
            <h2 className="mt-4 text-center font-display text-7xl leading-none text-accent md:text-9xl">
              “
            </h2>
            <blockquote className="mt-8 border-l-2 border-primary/60 pl-6 text-xl leading-relaxed text-muted-foreground italic md:text-2xl">
              “What all of them believed was that a killing was going to happen, although none of
              them knew who was actually going to die. They each assumed it was going to be someone
              else- which is a mistake that people who have never killed anyone are likely to make.”
            </blockquote>
          </div>

          <div>
            <p className="eyebrow italic tracking-[0.28em]">THE STORY</p>
            <h2 className="mt-4 font-display text-3xl leading-tight text-foreground md:text-4xl">
              A serene life, <em className="italic">interrupted.</em>
            </h2>
            <div className="rule-gold my-8 max-w-xs" />
            <div className="space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
              <p>
                <span className="drop-cap">F</span>rank Kolski is a nearly 80-year-old man who long
                ago retired from his career as a Detroit newspaperman and now lives alone in a cabin
                on Michigan's Pere Marquette River. He spends his days fly-fishing the fabled river
                for its brown trout, rereading his favorite books, listening to the piano music LPs
                his father bequeathed to him, and from time to time staring at the two urns on the
                cabin's bookshelves — the ones that hold the ashes of his wife and their young son.
              </p>
              <p>
                The solitude of Kolski's life is interrupted by an invitation from his younger
                brother to join him for some trout fishing in the headwaters of Alder Creek, high in
                a hollow off a valley in the mountains of northern Pennsylvania. Frank accepts — and
                is drawn into a story about their father that can only be silenced by killing the
                man who told it.
              </p>
              <p>
                That is what the brothers plan to do. But it doesn't work quite so simply. In the
                end, Frank Kolski is left to make a choice. It is a decision he could die for.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Excerpt() {
  return (
    <section id="excerpt" className="py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-5 text-center md:px-8">
        <p className="eyebrow">Excerpt</p>
        <h2 className="mt-4 font-display text-3xl text-foreground md:text-4xl">
          The beginning of the story
        </h2>
        <div className="rule-gold mx-auto my-8 max-w-xs" />
        <p className="text-left text-base leading-loose text-muted-foreground md:text-lg">
          Up the mountain valley the road goes, and the boy goes with it, going higher and higher and
          higher up the valley, first out of the light of the open valley and then up into the dark
          closeness of the forest and then higher again and finally breaking out into the light. It is
          like being alive and dying and coming back to life again, but he is just a little boy, and he
          has not yet begun to think about dying. 
        </p>
        <a
          href={AMAZON_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline-gold mt-10 px-7 py-3.5 text-xs"
        >
          Read the Full Chapter on Amazon
        </a>
      </div>
    </section>
  );
}

function Author() {
  return (
    <section id="author" className="border-y border-border bg-card/40 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <div className="relative">
              <div className="absolute -inset-3 rounded-lg border border-primary/30" />
              <img
                src={authorPhoto}
                alt="Portrait of author Robert Patrick Strickler"
                width={1024}
                height={1024}
                loading="lazy"
                className="relative w-full rounded-lg object-cover grayscale"
              />
            </div>
          </div>

          <div>
            <p className="eyebrow">About the Author</p>
            <h2 className="mt-4 font-display text-3xl text-foreground md:text-[2.6rem]">
              Robert Patrick Strickler
            </h2>
            <div className="rule-gold my-8 max-w-sm" />
            <div className="space-y-5 text-base leading-relaxed text-muted-foreground md:text-lg">
              <p>
                Robert Patrick Strickler began his long career in communications as a news reporter
                for the <em>South Bend Tribune</em>, the <em>Kalamazoo Gazette</em>, and the{" "}
                <em>St. Louis Post Dispatch</em>.
              </p>
              <p>
                He served as a features editor at the <em>Detroit Free Press</em>, a correspondent
                for <em>Life Magazine</em>, and contributed fishing stories to{" "}
                <em>Field &amp; Stream</em> and <em>Sports Afield</em>.
              </p>
              <p>
                Later serving as Director of Communications at UW–Madison and founding a
                tech-communications firm, he now lives in a quiet small town in Wisconsin with his
                wife Joyce.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CtaBanner() {
  return (
    <section className="relative isolate overflow-hidden py-24 md:py-32">
      <img
        src={forestMist}
        alt=""
        aria-hidden="true"
        width={1920}
        height={1280}
        loading="lazy"
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-30"
      />
      <div className="veil absolute inset-0 -z-10" />
      <div className="mx-auto max-w-md px-5 text-center md:px-8">
        <div className="rounded-lg border border-gold/60 bg-forest-deep/90 p-10 shadow-2xl md:p-14">
          <h2 className="font-display text-4xl text-foreground md:text-5xl">
            Amazon Books
          </h2>
          <a
            href={AMAZON_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-center rounded-full border border-gold px-9 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-gold transition-colors hover:bg-gold/10"
          >
            Order Now
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="border-t border-border bg-background py-14">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col items-center gap-8 text-center">
          <div>
            <p className="font-display text-sm tracking-[0.3em] text-foreground">
              ROBERT PATRICK STRICKLER
            </p>
            <p className="mt-2 font-display text-base italic tracking-[0.12em] text-muted-foreground">
              The Storyteller from Alder Creek
            </p>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {["\n", "\n", "\n"].map((label) => (
              <a
                key={label}
                href="mailto:hello@robertpatrickstrickler.com"
                className="text-xs uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-accent"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="rule-gold w-full max-w-md" />

          <p className="text-xs leading-relaxed text-muted-foreground">
            Cover Photograph by Lucy Judy &nbsp;|&nbsp; ISBN: 978193733072
          </p>
          <p className="text-xs text-muted-foreground/70">
            © 2026 Robert Patrick Strickler. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <div className="min-h-screen scroll-smooth bg-background">
      <Header />
      <main>
        <Hero />
        <Excerpt />
        <Hook />
        <Author />
        <CtaBanner />
      </main>
      <Footer />
    </div>
  );
}
