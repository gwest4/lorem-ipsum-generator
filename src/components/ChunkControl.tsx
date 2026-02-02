import type { ChunkProps } from "./components/Chunk";

export type ChunkControlType = ChunkProps & {
  id: number;
};

export type ChunkControlProps = ChunkControlType & {
  onDelete: (id: number) => void;
};

function ChunkControl(props: ChunkControlProps) {
  const { id, tag, size, onDelete } = props;
  return (
    <div>
      <span>
        {tag}: {size}
      </span>
      <button onClick={() => onDelete(id)}>
        ❌
      </button>
    </div>
  );
}

export default ChunkControl;
