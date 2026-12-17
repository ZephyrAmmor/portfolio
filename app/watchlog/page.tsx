import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/site-shell";
import { createMetadata } from "@/lib/metadata";
import styles from "./page.module.css";

type RatedTitle = {
  title: string;
  rating: string;
  notes?: string;
};

type StatusTitle = {
  title: string;
  status: string;
};

type WatchlistTitle = {
  title: string;
  notes: string;
};

const koreanDramas: RatedTitle[] = [
  { title: "All of Us Are Dead", rating: "9.5/10", notes: "A bit sad" },
  {
    title: "Angel's Last Mission: Love",
    rating: "8/10",
    notes: "Boring",
  },
  { title: "Backstreet Rookie", rating: "8.5/10" },
  { title: "Big Mouth", rating: "10/10" },
  { title: "Buried Hearts", rating: "8/10" },
  { title: "Business Proposal", rating: "10/10" },
  { title: "Crash Course in Romance", rating: "9/10" },
  { title: "Crash Landing on You", rating: "10/10" },
  { title: "Descendants of the Sun", rating: "10/10" },
  { title: "Destined With You", rating: "9/10", notes: "Watched twice" },
  { title: "Doctor Slump", rating: "8/10", notes: "Just fine" },
  { title: "Doctor Stranger", rating: "8.5/10" },
  { title: "Doom at Your Service", rating: "10/10" },
  { title: "Doona!", rating: "8/10" },
  { title: "Extraordinary Attorney Woo", rating: "8.5/10" },
  { title: "Family by Choice", rating: "10/10" },
  { title: "Fight for My Way", rating: "9/10" },
  { title: "Goblin", rating: "10/10" },
  { title: "Healer", rating: "10/10", notes: "Watched 2–3 times" },
  { title: "Her Private Life", rating: "8.5/10" },
  { title: "Hometown Cha-Cha-Cha", rating: "10/10" },
  { title: "Hotel del Luna", rating: "10/10" },
  { title: "I'm Not a Robot", rating: "9.5/10" },
  {
    title: "Itaewon Class",
    rating: "8.5/10",
    notes: "Hurried after 10 episodes; middle wasn't good",
  },
  { title: "It's Okay to Not Be Okay", rating: "9/10" },
  { title: "King the Land", rating: "8.5/10" },
  { title: "Love Next Door", rating: "9/10" },
  { title: "Love Scout", rating: "9/10" },
  { title: "Lovely Runner", rating: "10/10" },
  { title: "Melting Me Softly", rating: "7/10" },
  { title: "Mr. Plankton", rating: "10/10" },
  { title: "My Dearest Nemesis", rating: "8.5/10" },
  { title: "My Demon", rating: "9.5/10" },
  { title: "My ID Is Gangnam Beauty", rating: "10/10" },
  { title: "My Love from the Star", rating: "10/10" },
  { title: "My Lovely Liar", rating: "8.5/10" },
  { title: "My Roommate Is a Gumiho", rating: "8.5/10" },
  { title: "My Sweet Mobster", rating: "7/10", notes: "At most 7" },
  { title: "One Spring Night", rating: "10/10" },
  { title: "Our Beloved Summer", rating: "9/10" },
  { title: "Our Blues", rating: "9/10" },
  { title: "Queen of Tears", rating: "10/10" },
  { title: "Reborn Rich", rating: "9/10" },
  { title: "Romance Is a Bonus Book", rating: "7/10" },
  { title: "Run On", rating: "8/10" },
  { title: "Shooting Stars", rating: "9/10" },
  { title: "Snowdrop", rating: "10/10" },
  {
    title: "Something in the Rain",
    rating: "8.5/10",
    notes: "Ending was a bit off",
  },
  { title: "Start-Up", rating: "9.5/10" },
  { title: "Strong Girl Bong-soon", rating: "8/10" },
  { title: "Suspicious Partner", rating: "9/10" },
  { title: "Taxi Driver", rating: "9/10" },
  { title: "The Atypical Family", rating: "8.5/10" },
  { title: "The Beauty Inside", rating: "7.5/10" },
  { title: "The K2", rating: "9.5/10" },
  { title: "The King: Eternal Monarch", rating: "10/10" },
  { title: "The Legend of the Blue Sea", rating: "10/10" },
  { title: "Twenty-Five Twenty-One", rating: "9/10" },
  { title: "Twinkling Watermelon", rating: "9.5/10" },
  {
    title: "Uncontrollably Fond",
    rating: "9/10",
    notes: "Not finished",
  },
  { title: "Undercover High School", rating: "8/10" },
  { title: "Vagabond", rating: "10/10" },
  { title: "Vincenzo", rating: "10/10" },
  { title: "W – Two Worlds Apart", rating: "10/10" },
  { title: "Weightlifting Fairy Kim Bok-joo", rating: "8.5/10" },
  { title: "Welcome to Samdal-ri", rating: "8.5/10" },
  { title: "What's Wrong with Secretary Kim", rating: "8.5/10" },
  { title: "When Life Gives You Tangerines", rating: "10/10" },
  { title: "When the Phone Rings", rating: "9/10" },
  { title: "While You Were Sleeping", rating: "10/10" },
  { title: "Forecasting Love and Weather", rating: "7.5/10" },
];

const chineseDramas: RatedTitle[] = [
  {
    title: "Amidst a Snowstorm of Love",
    rating: "10/10",
    notes: "Watched twice",
  },
  { title: "As Beautiful as You", rating: "10/10" },
  { title: "Exclusive Fairytale", rating: "8.5/10", notes: "Funny drama" },
  { title: "Falling Into Your Smile", rating: "9/10" },
  { title: "Fireworks of My Heart", rating: "10/10" },
  { title: "Forever and Ever", rating: "8.5/10" },
  { title: "Hidden Love", rating: "10/10", notes: "Watched twice" },
  {
    title: "Here We Meet Again",
    rating: "7/10",
    notes: "Didn't like the couple",
  },
  { title: "Lighter & Princess", rating: "9.5/10" },
  {
    title: "Love O2O",
    rating: "9.5/10",
    notes: "Watched twice; found the beauty/handsomeness logic strange",
  },
  { title: "Love Scenery", rating: "8/10" },
  {
    title: "Miss Crow with Mr. Lizard",
    rating: "Unrated",
    notes: "Dropped / incomplete",
  },
  { title: "My Lover Friend", rating: "10/10" },
  { title: "Only for Love", rating: "10/10" },
  { title: "Our Secret", rating: "10/10" },
  { title: "Put Your Head on My Shoulder", rating: "10/10" },
  {
    title: "Smile to Life",
    rating: "9.5/10",
    notes: "Ending isn't directly sad",
  },
  { title: "The First Frost", rating: "9.5/10" },
  {
    title: "The Love You Give Me",
    rating: "7.5/10",
    notes: "Liked the child character",
  },
  { title: "When I Fly Towards You", rating: "10/10", notes: "Watched twice" },
  { title: "You Are My Glory", rating: "10/10", notes: "Watched twice" },
];

const englishSeries: RatedTitle[] = [
  { title: "Peaky Blinders", rating: "9/10" },
  { title: "The Mentalist", rating: "9/10" },
  { title: "Reacher", rating: "9/10" },
];

const anime: RatedTitle[] = [
  { title: "Attack on Titan", rating: "11/10" },
  {
    title: "Demon Slayer",
    rating: "10/10",
    notes: "Initially quit, came back, and loved it",
  },
  { title: "Death Note", rating: "9.5/10" },
  { title: "Jujutsu Kaisen", rating: "9/10", notes: "Two seasons" },
  { title: "Naruto", rating: "9/10" },
  { title: "Naruto Shippuden", rating: "9/10" },
  { title: "Solo Leveling", rating: "9.9/10" },
  {
    title: "The God of High School",
    rating: "8/10",
    notes: "Season watched; overall story incomplete",
  },
];

const pausedTitles: StatusTitle[] = [
  { title: "The Heirs", status: "Dropped; watched the ending in a hurry" },
  { title: "True Beauty", status: "Started, didn't like it" },
  {
    title: "Pinocchio",
    status: "Dropped after approximately 10–12 episodes",
  },
  { title: "Touch Your Heart", status: "Started, didn't like it" },
  { title: "Forever Love (2020)", status: "Started; disliked the acting" },
  {
    title: "Melo Movie",
    status: "Stopped after the first episode; reason unknown",
  },
  {
    title: "Uncontrollably Fond",
    status: "Unfinished; stopped before the ending",
  },
  { title: "Miss Crow with Mr. Lizard", status: "Dropped / incomplete" },
];

const watchlist: WatchlistTitle[] = [
  {
    title: "Reply 1988",
    notes: "Tried starting twice; still haven't committed",
  },
  {
    title: "Alchemy of Souls",
    notes: "Hesitant because of its fantasy setting",
  },
];

export const metadata: Metadata = createMetadata(
  "Watchlog",
  "A personal archive of stories Abdul Samad has watched, rated, paused, or left unfinished.",
  { path: "/watchlog" },
);

function RatedTable({
  title,
  titles,
}: {
  title: string;
  titles: RatedTitle[];
}) {
  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <caption className={styles.visuallyHidden}>{title}</caption>
        <thead>
          <tr>
            <th scope="col">Title</th>
            <th scope="col">Rating</th>
            <th scope="col">Notes</th>
          </tr>
        </thead>
        <tbody>
          {titles.map((item) => (
            <tr key={item.title}>
              <th scope="row">{item.title}</th>
              <td className={styles.rating}>{item.rating}</td>
              <td>{item.notes ?? "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function StatusTable({
  title,
  columnLabel,
  titles,
}: {
  title: string;
  columnLabel: "Status" | "Notes";
  titles: StatusTitle[] | WatchlistTitle[];
}) {
  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <caption className={styles.visuallyHidden}>{title}</caption>
        <thead>
          <tr>
            <th scope="col">Title</th>
            <th scope="col">{columnLabel}</th>
          </tr>
        </thead>
        <tbody>
          {titles.map((item) => (
            <tr key={item.title}>
              <th scope="row">{item.title}</th>
              <td>{"status" in item ? item.status : item.notes}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function WatchlogPage() {
  return (
    <SiteShell>
      <main className={styles.page}>
        <header className={styles.header}>
          <p className={styles.eyebrow}>A personal archive</p>
          <h1 className={styles.title}>Watchlog</h1>
          <p className={styles.tagline}>
            A personal archive of stories I&apos;ve watched, rated, paused, or
            left unfinished.
          </p>
          <p className={styles.intro}>
            Some stories stay with you long after the credits roll. This is my
            little collection of them — from Korean and Chinese dramas to anime
            and English-language series.
          </p>
          <p className={styles.intro}>
            I enjoy stories that feel lived-in: memorable characters, believable
            relationships, emotional depth, and worlds that feel like someone
            actually lived in them.
          </p>
          <p className={styles.disclaimer}>
            These ratings are entirely personal. They&apos;re not reviews or
            objective scores.
          </p>
          <p className={styles.stats}>
            <strong>103</strong> tracked titles <span>·</span>{" "}
            <strong>92</strong> dramas <span>·</span> <strong>3</strong>{" "}
            English-language series <span>·</span> <strong>8</strong> anime
          </p>
        </header>

        <div className={styles.collection}>
          <section className={styles.section} aria-labelledby="korean-dramas">
            <h2 id="korean-dramas">Korean dramas</h2>
            <RatedTable title="Korean dramas" titles={koreanDramas} />
          </section>
          <section className={styles.section} aria-labelledby="chinese-dramas">
            <h2 id="chinese-dramas">Chinese dramas</h2>
            <RatedTable title="Chinese dramas" titles={chineseDramas} />
          </section>
          <section className={styles.section} aria-labelledby="english-series">
            <h2 id="english-series">English-language series</h2>
            <RatedTable
              title="English-language series"
              titles={englishSeries}
            />
          </section>
          <section className={styles.section} aria-labelledby="anime">
            <h2 id="anime">Anime</h2>
            <RatedTable title="Anime" titles={anime} />
          </section>
          <section className={styles.section} aria-labelledby="paused">
            <h2 id="paused">Paused, dropped &amp; unfinished</h2>
            <p className={styles.sectionIntro}>
              Not every story gets finished. These are kept separate from my
              rated collection.
            </p>
            <StatusTable
              title="Paused, dropped, and unfinished titles"
              columnLabel="Status"
              titles={pausedTitles}
            />
          </section>
          <section className={styles.section} aria-labelledby="watchlist">
            <h2 id="watchlist">On my watchlist</h2>
            <StatusTable
              title="On my watchlist"
              columnLabel="Notes"
              titles={watchlist}
            />
          </section>
        </div>

        <p className={styles.closing}>
          An ongoing collection. More stories, more memories, and probably a few
          more 10/10s.
        </p>
      </main>
    </SiteShell>
  );
}
