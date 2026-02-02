import { useState } from "react";
import type { ChunkProps, ChunkSize, ChunkTag } from "./Chunk";
import type { ChunkControlProps, ChunkControlType } from "./ChunkControl";
import ChunkControl from "./ChunkControl";

type ChunkControlsProps = {
  chunks: ChunkControlType[];
  onAdd: (chunk: ChunkProps) => void;
  onClear: () => void;
  onDelete: (id: ChunkControlType["id"]) => void;
};

export default function ChunkControls(props: ChunkControlsProps) {
  const { chunks, onAdd, onDelete, onClear } = props;
  const [selectedChunkSize, setSelectedChunkSize] =
    useState<ChunkSize>("medium");

  const addChunk = (tag: ChunkTag) => {
    onAdd({
      tag,
      size: selectedChunkSize,
    });
  };

  return (
    <div>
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
          <button onClick={onClear}>clear</button>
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
  );
}
