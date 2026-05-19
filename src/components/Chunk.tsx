import { useMemo, type ReactNode } from "react";
import Generator, { type GeneratorWordCount } from "../Generator";
import { getRandomInt } from "../utils";

export type ChunkSize = "small" | "medium" | "large";

export type ChunkTag =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "p"
  | "ul"
  | "ol"
  | "blockquote";

export type ChunkProps = {
  tag: ChunkTag;
  size: ChunkSize;
  startWithLoremIpsum?: boolean;
};

type ChunkBase = (props: ChunkProps) => ReactNode;

type WordCountConfig = {
  small: GeneratorWordCount;
  medium: GeneratorWordCount;
  large: GeneratorWordCount;
};

export default function Chunk(props: ChunkProps) {
  const { tag } = props;

  const Component = useMemo<ChunkBase | undefined>(() => {
    if (tag === "p") {
      return ParagraphChunk;
    }
    if (tag === "blockquote") {
      return BlockquoteChunk;
    }
    if (["h1", "h2", "h3", "h4"].includes(tag)) {
      return HeadingChunk;
    }
    if (["ul", "ol"].includes(tag)) {
      return ListChunk;
    }
  }, [tag]);

  if (!Component) {
    return <div>Unsupported tag: {tag}</div>;
  }

  return <Component {...props}></Component>;
}

const paragraphWordCountConfig: WordCountConfig = {
  small: { min: 10, max: 20 },
  medium: { min: 50, max: 70 },
  large: { min: 100, max: 120 },
};
function ParagraphChunk(props: ChunkProps) {
  const { size, startWithLoremIpsum } = props;
  const text = useMemo(() => {
    const wordCount = paragraphWordCountConfig[size];
    const generator = new Generator();
    return generator.generateHtml({
      wordCount,
      startWithLoremIpsum,
      capitalize: true,
    });
  }, [size, startWithLoremIpsum]);

  return <p dangerouslySetInnerHTML={{ __html: text }}></p>;
}

const blockquoteWordCountConfig: WordCountConfig = {
  small: { min: 5, max: 15 },
  medium: { min: 20, max: 40 },
  large: { min: 50, max: 70 },
};
function BlockquoteChunk(props: ChunkProps) {
  const { size, startWithLoremIpsum } = props;
  const text = useMemo(() => {
    const wordCount = blockquoteWordCountConfig[size];
    const generator = new Generator();
    return generator.generateHtml({
      wordCount,
      startWithLoremIpsum,
      capitalize: true,
    });
  }, [size, startWithLoremIpsum]);
  return (
    <blockquote>
      <p dangerouslySetInnerHTML={{ __html: text }}></p>
    </blockquote>
  );
}

const headingWordCountConfig: WordCountConfig = {
  small: { min: 3, max: 6 },
  medium: { min: 6, max: 12 },
  large: { min: 12, max: 24 },
};
function HeadingChunk(props: ChunkProps) {
  const { tag, size, startWithLoremIpsum } = props;
  const text = useMemo(() => {
    const wordCount = headingWordCountConfig[size];
    const generator = new Generator();
    return generator.generateHtml({
      wordCount,
      startWithLoremIpsum,
      capitalize: true,
    });
  }, [size, startWithLoremIpsum]);
  const Component = tag;
  return <Component dangerouslySetInnerHTML={{ __html: text }}></Component>;
}

const listItemCountConfig: WordCountConfig = {
  small: 2,
  medium: { min: 3, max: 6 },
  large: { min: 6, max: 10 },
};
function ListChunk(props: ChunkProps) {
  const { tag, size } = props;
  const listItems = useMemo(() => {
    const count = listItemCountConfig[size];
    const listItemCount =
      typeof count === "number" ? count : getRandomInt(count.min, count.max);
    return [...Array(listItemCount).keys()].map((idx) => (
      <ListItemChunk key={idx} startWithLoremIpsum={idx === 0} />
    ));
  }, [size]);
  const Component = tag;
  return <Component>{listItems}</Component>;
}

function ListItemChunk(props: { startWithLoremIpsum: boolean }) {
  const { startWithLoremIpsum } = props;
  const text = useMemo(() => {
    const generator = new Generator();
    return generator.generateHtml({
      wordCount: { min: 3, max: 12 },
      startWithLoremIpsum,
      capitalize: true,
    });
  }, [startWithLoremIpsum]);
  return <li dangerouslySetInnerHTML={{ __html: text }}></li>;
}
