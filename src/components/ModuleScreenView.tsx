import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { InfoSection, ModuleScreen } from "../types";
import { Card } from "./Card";
import { Button } from "./Button";
import { ContextBlocks } from "./ContextBlocks";
import { QuestionCard } from "./QuestionCard";
import { DeckItem } from "./DeckItem";
import { FiveCheckStrip, HelpLevels, Sign, StopCheckConfirm } from "./Signs";
import { SCREEN_DIAGRAMS, type Track } from "../ui/theme";
import { ArtImage } from "./ArtImage";
import styles from "./ModuleScreenView.module.css";

export interface ModuleScreenViewProps {
  screen: ModuleScreen;
  track: Track;
  /** e.g. "Module 1: Where's the Line?" */
  kicker?: string;
  /** The module's first screen carries its illustration. */
  opening?: boolean;
  onDone: () => void;
}

type BulletGroup = NonNullable<InfoSection["bulletGroups"]>[number];

/** Two headed groups side by side read as a comparison: two lanes of one road. */
function isComparison(groups: readonly BulletGroup[] | undefined): boolean {
  return Boolean(groups && groups.length === 2 && groups.every((g) => g.heading && g.items.length > 1));
}

export function BulletGroups({ groups }: { groups?: readonly BulletGroup[] }) {
  if (!groups?.length) return null;
  const compare = isComparison(groups);
  return (
    <div className={compare ? styles.lanes : styles.groups}>
      {groups.map((group, i) => (
        <div className={compare ? styles.lane : styles.bulletGroup} key={i} data-lane={compare ? i : undefined}>
          {group.heading && <p className={styles.bulletHeading}>{group.heading}</p>}
          <ul>
            {group.items.map((item, j) => (
              <li key={j}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function InfoSectionBody({ section }: { section: InfoSection }) {
  return (
    <>
      <ContextBlocks blocks={section.blocks} />
      <BulletGroups groups={section.bulletGroups} />
      {section.note && <p className={styles.note}>{section.note}</p>}
    </>
  );
}

function artFor(screenId: string, track: Track, opening?: boolean): { art: ReactNode; wide: boolean } {
  if (opening) return { art: <ArtImage name={track} priority />, wide: true };
  switch (SCREEN_DIAGRAMS[screenId]) {
    case "fiveCheck3":
      return { art: <FiveCheckStrip upTo={3} />, wide: true };
    case "fiveCheck5":
      return { art: <FiveCheckStrip upTo={5} />, wide: true };
    case "stopCheckConfirm":
      return { art: <StopCheckConfirm />, wide: true };
    case "helpLevels":
      return { art: <HelpLevels />, wide: true };
    default:
      return { art: <Sign track={track} size={112} />, wide: false };
  }
}

export function ModuleScreenView({ screen, track, kicker, opening, onDone }: ModuleScreenViewProps) {
  if (screen.type === "info") {
    const { art, wide } = artFor(screen.id, track, opening);
    return (
      <Card
        headingLevel="h1"
        variant="teaching"
        heading={screen.heading}
        eyebrow={screen.eyebrow ?? "Learn"}
        kicker={kicker}
        art={art}
        artWide={wide}
      >
        <InfoSectionBody section={screen} />
        {screen.sections?.map((section, i) => (
          <div className={styles.section} key={i}>
            {section.heading && <h2 className={styles.sectionHeading}>{section.heading}</h2>}
            <InfoSectionBody section={section} />
          </div>
        ))}
        <div className="actions-row">
          <Button onClick={onDone}>{screen.continueLabel}</Button>
        </div>
      </Card>
    );
  }

  if (screen.type === "choice") {
    const { art, wide } = opening ? artFor(screen.id, track, true) : { art: <Sign track={track} size={96} />, wide: false };
    return (
      <Card
        headingLevel="h1"
        variant="practice"
        heading={screen.heading ?? screen.eyebrow}
        eyebrow={screen.heading && screen.eyebrow ? screen.eyebrow : "Try it"}
        kicker={kicker}
        art={art}
        artWide={wide}
      >
        <QuestionCard
          context={screen.context}
          prompt={screen.prompt}
          options={screen.options.map((o) => ({ text: o.label, feedback: o.feedback }))}
          correctIndex={screen.correctIndex}
          shuffleSeed={screen.id}
          continueLabel={screen.continueLabel}
          onContinue={onDone}
        />
      </Card>
    );
  }

  if (screen.type === "deck") {
    return <DeckScreenView screen={screen} kicker={kicker} onDone={onDone} />;
  }

  return (
    <section className={styles.takeaway} aria-labelledby={`${screen.id}-h`}>
      <div className={styles.takeawaySign} aria-hidden="true">
        <Sign track={track} size={220} />
      </div>
      <p className={styles.takeawayTag}>{kicker ? `${kicker}: takeaway` : "Takeaway"}</p>
      <h1 id={`${screen.id}-h`} className="visually-hidden" tabIndex={-1} data-screen-heading>
        {screen.heading ?? "Takeaway"}
      </h1>
      <blockquote className={styles.takeawayQuote}>{screen.quote}</blockquote>
      <div className="actions-row">
        <Button variant="ink" onClick={onDone}>
          {screen.continueLabel}
        </Button>
      </div>
    </section>
  );
}

function DeckScreenView({
  screen,
  kicker,
  onDone,
}: {
  screen: Extract<ModuleScreen, { type: "deck" }>;
  kicker?: string;
  onDone: () => void;
}) {
  const [itemIndex, setItemIndex] = useState(0);
  const item = screen.items[itemIndex];
  const isLast = itemIndex === screen.items.length - 1;
  const remaining = screen.items.length - itemIndex - 1;
  const cardRef = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  // The next card replaces the button that was just pressed; keep keyboard focus on the deck.
  useEffect(() => {
    if (!moved.current) {
      moved.current = true;
      return;
    }
    cardRef.current?.focus({ preventScroll: true });
  }, [itemIndex]);

  return (
    <Card
      headingLevel="h1"
      variant="practice"
      eyebrow="Try it"
      heading={screen.heading}
      kicker={kicker}
      art={
        <p className={styles.deckCount} aria-label={`Card ${itemIndex + 1} of ${screen.items.length}`}>
          <span key={itemIndex} className={styles.deckNow}>
            {itemIndex + 1}
          </span>
          <span className={styles.deckOf}>/{screen.items.length}</span>
        </p>
      }
    >
      {screen.intro && <p>{screen.intro}</p>}
      <div className={styles.deck} data-remaining={Math.min(remaining, 2)}>
        <div key={item.id} ref={cardRef} tabIndex={-1} className={styles.deckCard} aria-label={`Card ${itemIndex + 1} of ${screen.items.length}`}>
          <DeckItem
            prompt={item.prompt}
            choiceLabels={item.choiceLabels ?? screen.choiceLabels ?? []}
            correctIndex={item.correctIndex}
            {...(item.choiceLabels ? { shuffleSeed: item.id } : {})}
            feedback={item.feedback}
            continueLabel={isLast ? screen.continueLabel : "Next card"}
            onContinue={() => {
              if (isLast) onDone();
              else setItemIndex((i) => i + 1);
            }}
          />
        </div>
      </div>
    </Card>
  );
}
