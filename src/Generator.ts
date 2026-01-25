import loremRaw from "./assets/lorem.txt?raw";
import { getRandomInt } from "./utils";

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
};

export default class Generator {
  wordPool: string[];

  constructor() {
    this.wordPool = newWordPool();
  }

  getWords(settings: GeneratorSettings) {
    const { wordCount, startWithLoremIpsum, capitalize } = settings;
    let count =
      typeof wordCount === "number"
        ? wordCount
        : getRandomInt(wordCount.min, wordCount.max);

    const outputList: string[] = [];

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

    const output = outputList.join(" ");
    return output;
  }
}
