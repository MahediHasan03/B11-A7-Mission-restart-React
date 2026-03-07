1. What is JSX, and why is it used?

JSX (JavaScript XML) is a syntax used in React that allows developers to write HTML-like code inside JavaScript. It makes UI code easier to read and helps describe how the interface should look.

2. What is the difference between State and Props?

State: Data that belongs to a component and can change over time.

Props: Data passed from a parent component to a child component. Props are read-only and cannot be changed by the child.

3. What is the useState hook, and how does it work?

useState is a React hook used to create and manage state in functional components. It returns a state value and a function to update that value. When the state updates, the component re-renders.

Example:

const [count, setCount] = useState(0);
4. How can you share state between components in React?

State can be shared by lifting the state up to a common parent component and passing it to child components using props.

5. How is event handling done in React?

Events in React are handled using camelCase syntax and by passing a function as the event handler.

Example:

<button onClick={handleClick}>Click Me</button>