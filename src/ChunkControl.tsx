import type { ChunkProps } from "./Chunk";

function ChunkControl(props: ChunkProps) {
  return <div>{JSON.stringify(props, null, 2)}</div>
}

export default ChunkControl