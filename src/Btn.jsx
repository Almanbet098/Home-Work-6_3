import { useCounterStore } from "./Store/Store";

const Btn = () => {
  const incrementCount = useCounterStore((state) => state.incrementCount);
  const decrementCount = useCounterStore((state) => state.decrementCount);
  const resetCount = useCounterStore((state) => state.resetCount);
  const incrementFiveCount = useCounterStore((state) => state.incrementFiveCount);
  const decrementFiveCount = useCounterStore ((state) => state.decrementFiveCount);

  return (
    <div>
      <button onClick={incrementCount} style={{
        color: 'white',
        backgroundColor: 'blue',
        border: 'none',
        padding: '10px 20px',
        margin: '5px',
        cursor: 'pointer',
      }}>+</button>
      <button onClick={decrementCount}
       style={{
        color: 'white',
        backgroundColor: 'red',
        border: 'none',
        padding: '10px 20px',
        margin: '5px',
        cursor: 'pointer',
      }}>-</button>
      <button onClick={resetCount}
       style={{
        color: 'white',
        backgroundColor: 'green',
        border: 'none',
        padding: '10px 20px',
        margin: '5px',
        cursor: 'pointer',
      }}>Reset</button>
      <button style={{
        color: 'white',
        backgroundColor: 'blue',
        border: 'none',
        padding: '10px 20px',
        margin: '5px',
        cursor: 'pointer',
      }
      } onClick={incrementFiveCount}>+5</button>
      <button style={{
        color: 'white',
        backgroundColor: 'red', 
        border: 'none',
        padding: '10px 20px',
        margin: '5px',
        cursor: 'pointer',
      }} onClick={decrementFiveCount}>-5</button>
    </div>

  );
};

export default Btn; 