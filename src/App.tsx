import { useState } from 'react'
import classes from './App.module.css'
import rawLorem from './assets/lorem.txt?raw'

type ChunkSize = 'small' | 'medium' | 'large';
type ChunkDefinitions = {
  tag: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'ul' | 'ol' | 'blockquote';
  size: ChunkSize;
}

function App() {
  console.log(rawLorem.split(' '))
  const [chunkDefinitions, setChunkDefinitions] = useState<ChunkDefinitions[]>([])
  const [selectedChunkSize, setSelectedChunkSize] = useState<ChunkSize>('medium')

  const appendChunkOption = (options: ChunkDefinitions) => {
    setChunkDefinitions(chunkDefinitions.concat(options))
  }

  return (
    <div className={`${classes.app}`}>
      <div className={`${classes.header}`}>
        <div>
          <h1>Local ipsum generator</h1>
          <p>
            Generate your lorem ipsum content, all on-device.
          </p>
        </div>
      </div>
      <div className={`${classes.controls} ${classes.panel}`}>
        <div>
          <input type='radio' name='size' value='small' id='small' checked={selectedChunkSize === 'small'} onChange={() => setSelectedChunkSize('small')}></input>
          <label htmlFor='small'>S</label>
          <input type='radio' name='size' value='medium' id='medium' checked={selectedChunkSize === 'medium'} onChange={() => setSelectedChunkSize('medium')}></input>
          <label htmlFor='medium'>M</label>
          <input type='radio' name='size' value='large' id='large' checked={selectedChunkSize === 'large'} onChange={() => setSelectedChunkSize('large')}></input>
          <label htmlFor='large'>L</label>
        </div>
        <div>
          <div>
            <button onClick={() => appendChunkOption({ tag: 'h1', size: selectedChunkSize })}>h1</button>
            <button onClick={() => appendChunkOption({ tag: 'h2', size: selectedChunkSize })}>h2</button>
            <button onClick={() => appendChunkOption({ tag: 'h3', size: selectedChunkSize })}>h3</button>
            <button onClick={() => appendChunkOption({ tag: 'h4', size: selectedChunkSize })}>h4</button>
          </div>
          <div>
            <button onClick={() => appendChunkOption({ tag: 'p', size: selectedChunkSize })}>p</button>
            <button onClick={() => appendChunkOption({ tag: 'ul', size: selectedChunkSize })}>ul</button>
            <button onClick={() => appendChunkOption({ tag: 'ol', size: selectedChunkSize })}>ol</button>
            <button onClick={() => appendChunkOption({ tag: 'blockquote', size: selectedChunkSize })}>blockquote</button>
          </div>
        </div>
        <div>
          {chunkDefinitions.map(chunkOption =>
            <div>{JSON.stringify(chunkOption, null, 2)}</div>
          )}
        </div>
      </div>
      <div className={`${classes.output} ${classes.panel}`}>
        Output
      </div>
    </div>
  )
}

export default App
