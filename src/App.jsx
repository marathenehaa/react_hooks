import BooleanExample from "./components/BooleanExample"
import NumberExample from "./components/NumberExample"
import StringExample from "./components/StringExample"
import ThemeSelection from "./components/ThemeSelection"

function App() {
//what is use state in react?
//Ans: use state is a react hook use to manage state(data) inside a funtional component.
//when the state value changed, React Automatically re-renders the component and updates UI.
// Adds local, reactive state variables to a component. It returns the current state value and a function to update it.
//syntax: const [state, setState] = useState(initialValue)
//state: stores current value
//setState: updates the state value
//initialvalue: initial value of the state 
   return (
    <>
      {/* <h2>Numbers Example</h2> */}
      {/* <NumberExample/> */}

      {/* <h1>String Example</h1>
      <StringExample/> */}

      <BooleanExample/>

      <ThemeSelection/>

    </>
  )
}

export default App
