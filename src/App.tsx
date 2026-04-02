import { useState } from "react";

import Chunk from "./components/Chunk";
import type { ChunkProps, ChunkTag } from "./components/Chunk";
import type {
  ChunkControlType,
  ChunkControlProps,
} from "./components/ChunkControl";
import ChunkControls from "./components/ChunkControls";

function App() {
  const [chunks, setChunks] = useState<ChunkControlType[]>(
    ["h2", "p", "p", "h3", "p", "ul", "p"].map((tag, index) => ({
      id: index,
      tag: tag as ChunkTag,
      size: "medium",
      startWithLoremIpsum: index === 0,
    })),
  );
  const [nextChunkId, setNextChunkId] = useState<number>(chunks.length);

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
