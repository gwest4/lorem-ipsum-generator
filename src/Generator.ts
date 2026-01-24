
import loremRaw from './assets/lorem.txt?raw'

const newWordPool = () => loremRaw.split(' ').filter(Boolean);

const getRandomInt = (max: number) => Math.floor(Math.random() * max);

export type GeneratorSettings = {
  startWithLoremIpsum?: boolean;
  capitalize?: boolean;
}

export default class Generator {
  wordPool: string[];

  constructor() {
    this.wordPool = newWordPool();
  }

  getWords(wordCount: number, settings: GeneratorSettings = {}) {
    const outputList: string[] = [];

    for (let i = 0; i < wordCount; i++) {
      if (this.wordPool.length === 0) {
        this.wordPool = newWordPool();
      }

      const randomIdx = getRandomInt(this.wordPool.length);

      outputList.push(this.wordPool.splice(randomIdx, 1)[0]);
    }

    if (settings.startWithLoremIpsum) {
      outputList.unshift('lorem', 'ipsum');
    }

    if (settings.capitalize && outputList.length !== 0) {
      const firstWord = outputList[0];
      const capitalizedFirstWord = firstWord[0].toUpperCase() + firstWord.slice(1);
      outputList[0] = capitalizedFirstWord
    }

    const output = outputList.join(' ');

    return output;
  }
}