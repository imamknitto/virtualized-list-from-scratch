import { VirtualizedList } from "./components";

const ITEMS = Array.from({ length: 100000 }, (_, index) => index);

function App() {
  return (
    <div className="h-screen w-full bg-gray-50 flex justify-center items-center">
      <div className="w-full max-w-sm py-5 bg-white px-5 rounded-md">
        <p className="text-sm text-gray-500">
          Virtualized List with {ITEMS.length} items
        </p>
        <div className="h-[200px] border mt-5">
          <VirtualizedList
            itemLength={ITEMS.length}
            itemHeight={50}
            windowHeight={200}
            renderItem={({ index, style }) => {
              return (
                <div
                  key={index}
                  className="h-[50px] border-b px-3"
                  style={style}
                >
                  Item {index}
                </div>
              );
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
