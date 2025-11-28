import { useState } from 'react'


function App() {

  const [step, setStep] = useState(0)

  const [count, setCount] = useState(0)

  const date = new Date('june 21  2027');
  date.setDate(date.getDate() + count);

  return (
    <>
      <p><button onClick={() => setStep(step => step - 1)}> -</button>
        <span>Step: {step}</span>
        <button onClick={() => setStep(step => step + 1)}> +</button></p>

      <p><button onClick={() => setCount(count => count - 1)}> -</button>
        <span>Count: {count}</span>
        <button onClick={() => setCount(count => count + 1)}> +</button></p>
      <p>

        <span>{count === 0 ? "Today is " : count > 0 ? `${count} days from today is ` : `${Math.abs(count)} days ago was`}</span>
        <span> {date.toDateString()}</span>
      </p>



    </>
  )
}

export default App
