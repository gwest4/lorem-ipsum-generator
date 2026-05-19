import { useState } from "react";

import Chunk from "./components/Chunk";
import type { ChunkProps, ChunkTag } from "./components/Chunk";
import type {
  ChunkControlType,
  ChunkControlProps,
} from "./components/ChunkControl";
import ChunkControls from "./components/ChunkControls";
import Welcome from "./components/Welcome";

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
    <>
      <Welcome />
      <main className="responsive">
        <ChunkControls
          chunks={chunks}
          onAdd={addChunk}
          onDelete={deleteChunk}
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
            <button className="transparent">
              <i>refresh</i>
              <span>Generate</span>
            </button>
            <button className="transparent" onClick={clearChunks} disabled={chunks.length === 0}>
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
