import loremRaw from './assets/lorem.txt?raw'

export type ChunkSize = 'small' | 'medium' | 'large';

export type ChunkTag = 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'ul' | 'ol' | 'blockquote';

export type ChunkProps = {
  id: number;
  tag: ChunkTag;
  size: ChunkSize;
}

console.log(loremRaw)

function Chunk(props: ChunkProps) {
  const Component = props.tag || 'div'
  const text = 'Lorem ipsum dolor sit amut';

  return <Component>{text}</Component>
}

export default Chunk