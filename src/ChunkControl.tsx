import type { ChunkProps } from "./Chunk";

export type ChunkControlProps = ChunkProps & {
  id: number;
}

function ChunkControl(props: ChunkControlProps) {
  return <div>{JSON.stringify(props, null, 2)}</div>
}

export default ChunkControl