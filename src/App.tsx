import { useState } from "react";

import Chunk from "./components/Chunk";
import type { ChunkProps, ChunkTag } from "./components/Chunk";
import type {
  ChunkControlType,
  ChunkControlProps,
} from "./components/ChunkControl";
import ChunkControls from "./components/ChunkControls";
import Welcome from "./components/Welcome";

const DEFAULT_CHUNKS: ChunkControlType[] = [
  "h2",
  "p",
  "p",
  "h3",
  "p",
  "ul",
  "p",
].map((tag, index) => ({
  id: index,
  tag: tag as ChunkTag,
  size: "medium",
  startWithLoremIpsum: index === 0,
}));

function App() {
  const [chunks, setChunks] = useState<ChunkControlType[]>(DEFAULT_CHUNKS);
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

  const resetChunks = () => {
    setChunks(DEFAULT_CHUNKS);
  };

  return (
    <>
      <Welcome />
      <main className="responsive">
        <ChunkControls
          chunks={chunks}
          onAdd={addChunk}
          onDelete={deleteChunk}
          onClear={clearChunks}
        ></ChunkControls>
        <div className="border small-round large-padding">
          {chunks.map(({ id, ...props }) => (
            <Chunk key={id} {...props}></Chunk>
          ))}
        </div>
      </main>
      <footer className="fixed transparent bottom left right bottom-padding large-padding">
        <nav className="center-align tiny-space m l">
          <nav className="toolbar">
            <button className="transparent" onClick={resetChunks}>
              <i>refresh</i>
              <span>Reset</span>
            </button>
            <button
              className="transparent"
              onClick={clearChunks}
              disabled={chunks.length === 0}
            >
              <i>close</i>
              <div>Clear</div>
            </button>
          </nav>
        </nav>
      </footer>
    </>
  );
}

export default App;
