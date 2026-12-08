---
title: Blog: React Interview Questions: The Ultimate Guide for 2026
department: Developer Blog
---
Blog post by Tusar Imran. Published 31 Jan 2026. Tags: react interview javascript career. Read online: https://tusharimran.vercel.app/blog/react-interview-questions

Crack your React interview with 50+ most asked questions, detailed answers, and real-world coding examples.

Preparing for a React interview? This comprehensive guide covers everything from basics to advanced concepts with real answers interviewers want to hear.

Basic Concepts (Junior Level)

1. What is React and why use it?

Answer:

React is a JavaScript library for building user interfaces, particularly single-page applications.

Key benefits:

Component-based: Reusable UI pieces

Virtual DOM: Fast updates and rendering

Declarative: Describe what you want, React handles how

Large ecosystem: Rich tooling and community support

Example:

jsx

function Welcome ( { name } ) {

return < h1 > Hello, { name } ! </ h1 > ;

}

2. What is JSX?

Answer:

JSX is a syntax extension for JavaScript that looks like HTML. It gets compiled to React.createElement() calls.

jsx

// JSX

const element = < h1 className = " title " > Hello </ h1 > ;

// Compiles to

const element = React . createElement (

'h1' ,

{ className : 'title' } ,

'Hello'

) ;

Key points:

Not HTML, it's JavaScript

Use className not class

Must return single root element

JavaScript expressions in {}

3. What's the difference between state and props?

Answer:

| Props | State |

|-------|-------|

| Passed from parent | Managed within component |

| Read-only | Can be updated |

| Cause re-render when changed | Cause re-render when updated |

| Function parameters | Component memory |

jsx

// Props

function Child ( { name } ) {

return < div > { name } </ div > ;

}

// State

function Parent ( ) {

const [ name , setName ] = useState ( 'John' ) ;

return < Child name = { name } /> ;

}

4. What is the Virtual DOM?

Answer:

Virtual DOM is a lightweight JavaScript representation of the real DOM. React uses it to:

Create virtual tree from components

Compare with previous version (diffing)

Calculate minimal changes needed

Update only changed parts in real DOM

Benefits:

Faster than direct DOM manipulation

Batch updates efficiently

Declarative programming model

5. Explain the component lifecycle

Answer:

React components go through three phases:

1. Mounting: Component created and inserted

jsx

constructor ( ) → render ( ) → componentDidMount ( )

// In hooks: useEffect(() => {}, [])

2. Updating: State or props change

jsx

render ( ) → componentDidUpdate ( )

// In hooks: useEffect(() => {}, [dependency])

3. Unmounting: Component removed

jsx

componentWillUnmount ( )

// In hooks: useEffect(() => { return () => {} }, [])

Intermediate Concepts (Mid Level)

6. What are React Hooks?

Answer:

Hooks let you use state and lifecycle features in function components.

Common hooks:

jsx

// State management

const [ count , setCount ] = useState ( 0 ) ;

// Side effects

useEffect ( ( ) => {

document . title = ` Count: ${ count } ` ;

} , [ count ] ) ;

// Context

const theme = useContext ( ThemeContext ) ;

// Refs

const inputRef = useRef ( ) ;

// Memoization

const expensive = useMemo ( ( ) => compute ( data ) , [ data ] ) ;

const callback = useCallback ( ( ) => handleClick ( ) , [ ] ) ;

// Reducer for complex state

const [ state , dispatch ] = useReducer ( reducer , initialState ) ;

7. What is useEffect and when to use it?

Answer:

useEffect runs side effects after render. It replaces lifecycle methods.

jsx

// Run once (componentDidMount)

useEffect ( ( ) => {

fetchData ( ) ;

} , [ ] ) ;

// Run when dependency changes (componentDidUpdate)

useEffect ( ( ) => {

document . title = ` Count: ${ count } ` ;

} , [ count ] ) ;

// Cleanup (componentWillUnmount)

useEffect ( ( ) => {

const subscription = subscribe ( ) ;

return ( ) => subscription . unsubscribe ( ) ;

} , [ ] ) ;

Use cases:

Data fetching

Subscriptions

DOM manipulation

Timers

8. Explain useMemo and useCallback

Answer:

useMemo: Memoizes computed values

jsx

const expensiveResult = useMemo ( ( ) => {

return items . filter ( item => item . price > 100 ) ;

} , [ items ] ) ; // Only recalculate if items change

useCallback: Memoizes functions

jsx

const handleClick = useCallback ( ( ) => {

console . log ( 'Clicked' , id ) ;

} , [ id ] ) ; // Only recreate if id changes

When to use:

Expensive calculations

Passing callbacks to optimized child components

Preventing unnecessary re-renders

9. What is prop drilling and how to avoid it?

Answer:

Prop drilling is passing props through multiple levels of components.

Problem:

jsx

< App >

< Header theme = { theme } /> { /* Just passing through */ }

< Nav theme = { theme } /> { /* Just passing through */ }

< UserMenu theme = { theme } /> { /* Finally used */ }

Solutions:

1. Context API:

jsx

const ThemeContext = createContext ( ) ;

function App ( ) {

return (

< ThemeContext.Provider value = { theme } >

< Header />

</ ThemeContext.Provider >

) ;

}

function UserMenu ( ) {

const theme = useContext ( ThemeContext ) ;

}

2. Component Composition:

jsx

function App ( ) {

return (

< Header >

< Nav >

< UserMenu theme = { theme } />

</ Nav >

</ Header >

) ;

}

10. What is React.memo()?

Answer:

React.memo() is a higher-order component that memoizes component rendering.

jsx

const ExpensiveComponent = React . memo ( ( { data } ) => {

// Only re-renders if data changes

return < div > { expensiveCalculation ( data ) } </ div > ;

} ) ;

// With custom comparison

const Component = React . memo (

( { user } ) => < div > { user . name } </ div > ,

( prevProps , nextProps ) => prevProps . user . id === nextProps . user . id

) ;

Use when:

Component renders often with same props

Component is expensive to render

Props are stable

Advanced Concepts (Senior Level)

11. How does React reconciliation work?

Answer:

Reconciliation is the algorithm React uses to diff the old and new Virtual DOM.

Key strategies:

Different element types → Replace entire tree

Same element type → Update props only

Keys → Identify which items changed

jsx

// Without keys (slow)

< ul >

{ items . map ( item => < li > { item } </ li > ) }

</ ul >

// With keys (fast)

< ul >

{ items . map ( item => < li key = { item . id } > { item . name } </ li > ) }

</ ul >

12. What are React Portals?

Answer:

Portals render children outside the parent DOM hierarchy.

jsx

function Modal ( { children } ) {

return createPortal (

< div className = " modal " > { children } </ div > ,

document . getElementById ( 'modal-root' )

) ;

}

Use cases:

Modals

Tooltips

Dropdowns

Notifications

13. What is code splitting in React?

Answer:

Code splitting loads JavaScript on demand, reducing initial bundle size.

jsx

// Dynamic import

const HeavyComponent = lazy ( ( ) => import ( './HeavyComponent' ) ) ;

function App ( ) {

return (

< Suspense fallback = { < Spinner /> } >

< HeavyComponent />

</ Suspense >

) ;

}

// Route-based splitting

const Dashboard = lazy ( ( ) => import ( './Dashboard' ) ) ;

const Profile = lazy ( ( ) => import ( './Profile' ) ) ;

14. Explain Error Boundaries

Answer:

Error boundaries catch JavaScript errors anywhere in their child component tree.

jsx

class ErrorBoundary extends React . Component {

state = { hasError : false } ;

static getDerivedStateFromError ( error ) {

return { hasError : true } ;

}

componentDidCatch ( error , errorInfo ) {

logErrorToService ( error , errorInfo ) ;

}

render ( ) {

if ( this . state . hasError ) {

return < h1 > Something went wrong. </ h1 > ;

}

return this . props . children ;

}

}

// Usage

< ErrorBoundary >

< MyComponent />

</ ErrorBoundary >

Note: Error boundaries DON'T catch:

Event handlers

Async code

Server-side rendering

Errors in error boundary itself

15. What are Custom Hooks?

Answer:

Custom hooks are functions that use hooks and share stateful logic.

jsx

function useLocalStorage ( key , initialValue ) {

const [ value , setValue ] = useState ( ( ) => {

const stored = localStorage . getItem ( key ) ;

return stored ? JSON . parse ( stored ) : initialValue ;

} ) ;

useEffect ( ( ) => {

localStorage . setItem ( key , JSON . stringify ( value ) ) ;

} , [ key , value ] ) ;

return [ value , setValue ] ;

}

// Usage

function Component ( ) {

const [ name , setName ] = useLocalStorage ( 'name' , '' ) ;

}

Performance Questions

16. How to optimize React performance?

Answer:

1. Memoization

jsx

const MemoizedComponent = React . memo ( Component ) ;

const memoizedValue = useMemo ( ( ) => compute ( ) , [ deps ] ) ;

const memoizedCallback = useCallback ( ( ) => { } , [ deps ] ) ;

2. Code Splitting

jsx

const LazyComponent = lazy ( ( ) => import ( './Component' ) ) ;

3. Virtualization

jsx

import { FixedSizeList } from 'react-window' ;

< FixedSizeList

height = { 400 }

itemCount = { 10000 }

itemSize = { 35 }

>

{ Row }

</ FixedSizeList >

4. Avoid Inline Functions

jsx

// Bad

< button onClick = { ( ) => handleClick ( id ) } > Click </ button >

// Good

const handleClick = useCallback ( ( ) => handleClick ( id ) , [ id ] ) ;

< button onClick = { handleClick } > Click </ button >

5. Use Production Build

bash

npm run build

17. What causes unnecessary re-renders?

Answer:

Common causes:

Parent re-renders

State changes

Context value changes

New objects/arrays in props

Solutions:

jsx

// Bad: New object every render

< Child config = { { setting : true } } />

// Good: Memoize

const config = useMemo ( ( ) => ( { setting : true } ) , [ ] ) ;

< Child config = { config } />

// Bad: Context value changes every render

< Context.Provider value = { { user , setUser } } >

// Good: Memoize context value

const value = useMemo(() => ( { user , setUser } ), [user]);

< Context.Provider value = { value } >

State Management Questions

18. When to use Context vs Redux?

Answer:

Use Context when:

Simple global state

Rarely changes

Small to medium apps

Theme, auth, language

Use Redux when:

Complex state logic

Frequent updates

Large apps

Need middleware

Time-travel debugging

Clear state history

Modern alternative: Zustand

jsx

const useStore = create ( ( set ) => ( {

count : 0 ,

increment : ( ) => set ( ( state ) => ( { count : state . count + 1 } ) )

} ) ) ;

19. What is Redux Toolkit?

Answer:

Redux Toolkit is the official, opinionated way to write Redux.

jsx

import { createSlice , configureStore } from '@reduxjs/toolkit' ;

const counterSlice = createSlice ( {

name : 'counter' ,

initialState : { value : 0 } ,

reducers : {

increment : ( state ) => { state . value += 1 ; } , // Immer magic

decrement : ( state ) => { state . value -= 1 ; }

}

} ) ;

const store = configureStore ( {

reducer : {

counter : counterSlice . reducer

}

} ) ;

Benefits:

Less boilerplate

Built-in Immer

DevTools configured

Async handling with createAsyncThunk

Coding Challenges

20. Implement a custom useDebounce hook

jsx

function useDebounce ( value , delay ) {

const [ debouncedValue , setDebouncedValue ] = useState ( value ) ;

useEffect ( ( ) => {

const timer = setTimeout ( ( ) => {

setDebouncedValue ( value ) ;

} , delay ) ;

return ( ) => clearTimeout ( timer ) ;

} , [ value , delay ] ) ;

return debouncedValue ;

}

// Usage

function SearchComponent ( ) {

const [ query , setQuery ] = useState ( '' ) ;

const debouncedQuery = useDebounce ( query , 500 ) ;

useEffect ( ( ) => {

if ( debouncedQuery ) {

fetchResults ( debouncedQuery ) ;

}

} , [ debouncedQuery ] ) ;

}

21. Implement a todo list with CRUD operations

jsx

function TodoApp ( ) {

const [ todos , setTodos ] = useState ( [ ] ) ;

const [ input , setInput ] = useState ( '' ) ;

const addTodo = ( ) => {

setTodos ( [ ... todos , { id : Date . now ( ) , text : input , done : false } ] ) ;

setInput ( '' ) ;

} ;

const toggleTodo = ( id ) => {

setTodos ( todos . map ( todo =>

todo . id === id ? { ... todo , done : ! todo . done } : todo

) ) ;

} ;

const deleteTodo = ( id ) => {

setTodos ( todos . filter ( todo => todo . id !== id ) ) ;

} ;

return (

< div >

< input value = { input } onChange = { e => setInput ( e . target . value ) } />

< button onClick = { addTodo } > Add </ button >

{ todos . map ( todo => (

< div key = { todo . id } >

< input

type = " checkbox "

checked = { todo . done }

onChange = { ( ) => toggleTodo ( todo . id ) }

/>

< span style = { { textDecoration : todo . done ? 'line-through' : 'none' } } >

{ todo . text }

</ span >

< button onClick = { ( ) => deleteTodo ( todo . id ) } > Delete </ button >

</ div >

) ) }

</ div >

) ;

}

Quick Fire Round

22-30: One-Line Answers

22. What is lifting state up?

Moving state to common ancestor to share between components.

23. What are fragments?

<>...</> - Group elements without extra DOM nodes.

24. What is StrictMode?

Development tool to highlight potential problems.

25. What are refs?

Direct access to DOM elements or storing mutable values.

26. What is Suspense?

Component to show fallback while waiting for async operations.

27. What are Higher-Order Components?

Functions that take component and return enhanced component.

28. What is React.lazy()?

Dynamic import for code splitting components.

29. What is forwardRef?

Pass refs through components to DOM elements.

30. What is useImperativeHandle?

Customize ref value exposed to parent components.

Best Practices Questions

31. How do you structure a React project?

Answer:

src/

├── features/

│ ├── auth/

│ ├── dashboard/

│ └── profile/

├── shared/

│ ├── components/

│ ├── hooks/

│ └── utils/

├── store/

├── services/

└── App.tsx

Key principles:

Feature-based organization

Shared components separate

Co-locate related files

Clear boundaries

32. How do you handle forms in React?

Answer:

Controlled components:

jsx

function Form ( ) {

const [ email , setEmail ] = useState ( '' ) ;

return (

< input

value = { email }

onChange = { e => setEmail ( e . target . value ) }

/>

) ;

}

Libraries for complex forms:

React Hook Form (recommended)

Formik

Final Form

Interview Tips

1. Structure your answers:

Start with definition

Explain use case

Show code example

Mention alternatives

2. Think out loud:

Explain your thought process

Ask clarifying questions

Discuss trade-offs

3. Be honest:

Say "I don't know" if you don't

Explain how you'd find the answer

Show learning ability

4. Practice coding:

Use CodeSandbox

Build small projects

Review patterns

Conclusion

React interviews test both knowledge and problem-solving. Focus on:

Fundamentals first

Real-world experience over theory

Problem-solving approach

Best practices and patterns

Remember: Interviewers value understanding over memorization. Explain why , not just what .

Good luck! 🚀
