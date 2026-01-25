import type { ChunkProps } from "./Chunk";
import classes from "./ChunkControl.module.css";

export type ChunkControlType = ChunkProps & {
  id: number;
};

export type ChunkControlProps = ChunkControlType & {
  onDelete: (id: number) => void;
};

function ChunkControl(props: ChunkControlProps) {
  const { id, tag, size, onDelete } = props;
  return (
    <div className={`${classes.chunkControl}`}>
      <span>
        {tag}: {size}
      </span>
      <button className={`${classes.button}`} onClick={() => onDelete(id)}>
        ❌
      </button>
    </div>
  );
}

export default ChunkControl;
