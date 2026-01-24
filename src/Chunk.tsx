import { useMemo, type ReactNode } from 'react';
import Generator from './generator';

export type ChunkSize = 'small' | 'medium' | 'large';

export type ChunkTag = 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'ul' | 'ol' | 'blockquote';

export type ChunkProps = {
  tag: ChunkTag;
  size: ChunkSize;
  startWithLoremIpsum?: boolean;
}

type ChunkBase = (props: ChunkProps) => ReactNode

export default function Chunk(props: ChunkProps) {
  const { tag } = props;

  const Component = useMemo<ChunkBase|undefined>(() => {
    if (tag === 'p') {
      return ParagraphChunk
    }
    if (tag === 'blockquote') {
      return BlockquoteChunk
    }
    if (['h1', 'h2', 'h3', 'h4'].includes(tag)) {
      return HeadingChunk
    }
    if (['ul', 'ol'].includes(tag)) {
      return ListChunk
    }
  }, [tag])

  if (!Component) {
    return <div>Unsupported tag: {tag}</div>
  }
  
  return <Component {...props}></Component>
}

function ParagraphChunk(props: ChunkProps) {
  const { size, startWithLoremIpsum } = props;
  const text = useMemo(() => {
    const wordCount = (() => {
      if (size === 'large')
        return 120;
      if (size === 'medium')
        return 60;
      return 20;
    })()
    const generator = new Generator()
    return generator.getWords(wordCount, {
      startWithLoremIpsum,
      capitalize: true,
    });
  }, [size, startWithLoremIpsum])

  return (
    <p>{text}</p>
  )
}

function BlockquoteChunk(props: ChunkProps) {
  const { size } = props;
  return (
    <blockquote>
      <p>This is a {size} blockquote - George</p>
    </blockquote>
  )
}

function HeadingChunk(props: ChunkProps) {
  const { tag, size } = props;
  const Component = tag
  return (
    <Component>Lorem ipsum dolor sit amut ({size})</Component>
  )
}

function ListChunk(props: ChunkProps) {
  const { tag, size } = props;
  const Component = tag
  return (
    <Component>
      <li>Lorem ipsum</li>
      <li>Dolor sit amut ({size})</li>
    </Component>
  )
}