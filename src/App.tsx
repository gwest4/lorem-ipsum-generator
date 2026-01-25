import { useState } from "react";
import classes from "./App.module.css";

import Chunk from "./Chunk";
import type { ChunkSize, ChunkTag } from "./Chunk";
import ChunkControl from "./ChunkControl";
import type { ChunkControlType, ChunkControlProps } from "./ChunkControl";

function App() {
  const [chunks, setChunks] = useState<ChunkControlType[]>([]);
  const [selectedChunkSize, setSelectedChunkSize] =
    useState<ChunkSize>("medium");
  const [nextChunkId, setNextChunkId] = useState<number>(0);

  const onDelete = (idToDelete: ChunkControlProps["id"]) => {
    setChunks(chunks.filter((chunk) => chunk.id !== idToDelete));
  };

  const addChunk = (tag: ChunkTag) => {
    setChunks(
      chunks.concat({
        id: nextChunkId,
        tag,
        size: selectedChunkSize,
      }),
    );
    setNextChunkId(nextChunkId + 1);
  };

  return (
    <div className={`${classes.app}`}>
      <div className={`${classes.header}`}>
        <div>
          <h1>Local ipsum generator</h1>
          <p>Generate your lorem ipsum content, all on-device.</p>
        </div>
      </div>
      <div className={`${classes.controls} ${classes.panel}`}>
        <div>
          <input
            type="radio"
            name="size"
            value="small"
            id="small"
            checked={selectedChunkSize === "small"}
            onChange={() => setSelectedChunkSize("small")}
          ></input>
          <label htmlFor="small">S</label>
          <input
            type="radio"
            name="size"
            value="medium"
            id="medium"
            checked={selectedChunkSize === "medium"}
            onChange={() => setSelectedChunkSize("medium")}
          ></input>
          <label htmlFor="medium">M</label>
          <input
            type="radio"
            name="size"
            value="large"
            id="large"
            checked={selectedChunkSize === "large"}
            onChange={() => setSelectedChunkSize("large")}
          ></input>
          <label htmlFor="large">L</label>
        </div>
        <div>
          <div>
            <button onClick={() => addChunk("h1")}>h1</button>
            <button onClick={() => addChunk("h2")}>h2</button>
            <button onClick={() => addChunk("h3")}>h3</button>
            <button onClick={() => addChunk("h4")}>h4</button>
          </div>
          <div>
            <button onClick={() => addChunk("p")}>p</button>
            <button onClick={() => addChunk("ul")}>ul</button>
            <button onClick={() => addChunk("ol")}>ol</button>
            <button onClick={() => addChunk("blockquote")}>blockquote</button>
          </div>
        </div>
        <hr />
        {chunks.length > 0 && (
          <div>
            <button onClick={() => setChunks([])}>clear</button>
          </div>
        )}
        <div>
          {chunks.map(({ id, ...props }) => (
            <ChunkControl
              key={id}
              id={id}
              onDelete={onDelete}
              {...props}
            ></ChunkControl>
          ))}
        </div>
      </div>
      <div className={`${classes.output} ${classes.panel}`}>
        {chunks.map(({ id, ...props }) => (
          <Chunk key={id} {...props}></Chunk>
        ))}
      </div>
    </div>
  );
}

export default App;
