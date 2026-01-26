import loremRaw from "./assets/lorem.txt?raw";
import { getRandomInt } from "./utils";

const MIN_WORDS_BETWEEN_TAGS = 2;
const MAX_WORDS_BETWEEN_TAGS = 20;
const MIN_TAG_LENGTH = 2;
const MAX_TAG_LENGTH = 10;

const newWordPool = () => loremRaw.split(" ").filter(Boolean);

export type GeneratorWordCount =
  | number
  | {
      min: number;
      max: number;
    };

export type GeneratorSettings = {
  wordCount: GeneratorWordCount;
  startWithLoremIpsum?: boolean;
  capitalize?: boolean;
  insertBolds?: boolean;
  insertCode?: boolean;
  insertItalics?: boolean;
  insertLinks?: boolean;
  insertUnderlines?: boolean;
};

type Tag = {
  tag: string;
  endTag?: string;
};

export default class Generator {
  wordPool: string[];

  constructor() {
    this.wordPool = newWordPool();
  }

  generateHtml(settings: GeneratorSettings) {
    const { wordCount, startWithLoremIpsum, capitalize } = settings;
    let count =
      typeof wordCount === "number"
        ? wordCount
        : getRandomInt(wordCount.min, wordCount.max);

    let outputList: string[] = [];

    if (startWithLoremIpsum) {
      outputList.unshift("lorem", "ipsum");
      count = Math.max(count - 2, 0);
    }

    for (let i = 0; i < count; i++) {
      if (this.wordPool.length === 0) {
        this.wordPool = newWordPool();
      }
      const randomIdx = getRandomInt(0, this.wordPool.length);
      outputList.push(this.wordPool.splice(randomIdx, 1)[0]);
    }

    if (capitalize && outputList.length !== 0) {
      const firstWord = outputList[0];
      const capitalizedFirstWord =
        firstWord[0].toUpperCase() + firstWord.slice(1);
      outputList[0] = capitalizedFirstWord;
    }

    const tagsConfig = getTagsFromSettings(settings);
    if (tagsConfig.length > 0) {
      const taggedOutputList = [];
      while (outputList.length > 0) {
        const nextTagStartIdx = getRandomInt(
          MIN_WORDS_BETWEEN_TAGS,
          MAX_WORDS_BETWEEN_TAGS,
        );
        const tagLength = getRandomInt(MIN_TAG_LENGTH, MAX_TAG_LENGTH);
        const tag = tagsConfig[getRandomInt(0, tagsConfig.length)];
        taggedOutputList.push(
          ...outputList.splice(0, Math.min(nextTagStartIdx, outputList.length)),
        );
        if (outputList.length === 0) break;
        taggedOutputList.push(`<${tag.tag}>`);
        taggedOutputList.push(
          ...outputList.splice(0, Math.min(tagLength, outputList.length)),
        );
        taggedOutputList.push(`</${tag.endTag || tag.tag}>`);
        if (outputList.length === 0) break;
      }
      outputList = taggedOutputList;
    }

    const output = outputList.join(" ");
    return output;
  }
}

const getTagsFromSettings = (settings: GeneratorSettings) => {
  const {
    insertBolds = true,
    insertCode = true,
    insertItalics = true,
    insertLinks = true,
    insertUnderlines = true,
  } = settings;

  const tagsToInsert: Tag[] = [];

  if (insertBolds) {
    tagsToInsert.push({ tag: "b" });
  }
  if (insertCode) {
    tagsToInsert.push({ tag: "code" });
  }
  if (insertItalics) {
    tagsToInsert.push({ tag: "em" });
  }
  if (insertLinks) {
    tagsToInsert.push({
      tag: 'a href="https://example.com" target="_blank"',
      endTag: "a",
    });
  }
  if (insertUnderlines) {
    tagsToInsert.push({ tag: "u" });
  }

  return tagsToInsert;
};
