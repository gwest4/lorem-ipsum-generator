import { useState } from "react";

import Chunk from "./components/Chunk";
import type { ChunkProps } from "./components/Chunk";
import type {
  ChunkControlType,
  ChunkControlProps,
} from "./components/ChunkControl";
import ChunkControls from "./components/ChunkControls";

function App() {
  const [chunks, setChunks] = useState<ChunkControlType[]>([]);
  const [nextChunkId, setNextChunkId] = useState<number>(0);

  const deleteChunk = (idToDelete: ChunkControlProps["id"]) => {
    setChunks(chunks.filter((chunk) => chunk.id !== idToDelete));
  };

  const addChunk = (chunk: ChunkProps) => {
    setChunks(
      chunks.concat({
        id: nextChunkId,
        ...chunk,
      }),
    );
    setNextChunkId(nextChunkId + 1);
  };

  const clearChunks = () => {
    setChunks([]);
  };

  return (
    <main className="responsive">
      <ChunkControls
        chunks={chunks}
        onAdd={addChunk}
        onDelete={deleteChunk}
        onClear={clearChunks}
      ></ChunkControls>
      <div>
        {chunks.map(({ id, ...props }) => (
          <Chunk key={id} {...props}></Chunk>
        ))}
      </div>
    </main>
  );
}

export default App;
