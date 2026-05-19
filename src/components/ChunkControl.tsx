import type { ChunkProps } from "./Chunk";

export type ChunkControlType = ChunkProps & {
  id: number;
};

export type ChunkControlProps = ChunkControlType & {
  onDelete: (id: number) => void;
  onUpdate: (id: number, opts: ChunkProps) => void;
};

function ChunkControl(props: ChunkControlProps) {
  const { id, tag, size, onDelete, onUpdate } = props;
  return (
    <div>
      <span>
        {tag}: {size}
      </span>
      <button onClick={() => onDelete(id)}>❌</button>
    </div>
  );
}

export default ChunkControl;
