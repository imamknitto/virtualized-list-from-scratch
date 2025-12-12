/**
 * Komponen untuk membuat list yang virtualized
 * @param itemLength - Jumlah item yang akan di render
 * @param itemHeight - Tinggi setiap item
 * @param windowHeight - Tinggi window yang akan di render
 * @param renderItem - Fungsi untuk merender setiap item
 * @param className - Class name untuk komponen
 * @param rest - Props lainnya
 * @returns VirtualizedList
 *
 * TODO Next:
 * - Dynamic/Measure item height
 * - Horizontal Virtualized List
 * - Window/Viewport Based Virtualized List
 */
import { memo, useMemo, useState } from "react";
import clsx from "clsx";

interface IRenderItemProps {
  index: number;
  style: React.CSSProperties;
}

interface IVirtualizedList extends React.HTMLAttributes<HTMLDivElement> {
  itemLength: number;
  itemHeight: number;
  windowHeight: number;
  renderItem: (props: IRenderItemProps) => React.ReactNode;
}

const VirtualizedList = (props: IVirtualizedList) => {
  const {
    itemLength,
    itemHeight,
    windowHeight,
    renderItem,
    className,
    ...rest
  } = props;
  const [scrollTop, setScrollTop] = useState(0);

  const innerHeight = itemLength * itemHeight;
  const startIndex = Math.floor(scrollTop / itemHeight);
  const endIndex = Math.min(
    itemLength - 1,
    Math.floor((scrollTop + windowHeight) / itemHeight)
  );

  const items = useMemo(() => {
    const result = [];

    for (let i = startIndex; i <= endIndex; i++) {
      result.push(
        renderItem({
          index: i,
          style: {
            position: "absolute",
            top: `${i * itemHeight}px`,
            width: "100%",
            height: `${itemHeight}px`,
          },
        })
      );
    }

    return result;
  }, [startIndex, endIndex, itemHeight, renderItem]);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) =>
    setScrollTop(e.currentTarget.scrollTop);

  return (
    <div
      className={clsx("overflow-auto h-full", className)}
      {...rest}
      onScroll={handleScroll}
    >
      <div
        className="inner-area"
        style={{ position: "relative", height: `${innerHeight}px` }}
      >
        {items}
      </div>
    </div>
  );
};

export default memo(VirtualizedList);
