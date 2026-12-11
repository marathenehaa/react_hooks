import AddListArray from "./components/AddListArray"
import BooleanExample from "./components/BooleanExample"
import DeleteListArray from "./components/DeleteListArray"
import DisplayListArray from "./components/DisplayListArray"
import EmployeeDetailsObject from "./components/EmployeeDetailsObject"
import InputState from "./components/InputState"
import NumberExample from "./components/NumberExample"
import SearchInput from "./components/SearchInput"
import StringExample from "./components/StringExample"
import StudentDeatilsObject from "./components/StudentDeatilsObject"
import ThemeSelection from "./components/ThemeSelection"
import UpdateStudentObject from "./components/UpdateStudentObject"
import PracticeQuestions from "./components/PracticeQuestions"
import UseEffectExample from "./components/UseEffectExample"
import UseEffectEmptyDarray from "./components/UseEffectEmptyDarray"
import UseEffectWithDarray from "./components/UseEffectWithDarray"
import UseEffectDigitalClock from "./components/UseEffectDigitalClock"
import UseEffectApiFetch from "./components/UseEffectApiFetch"
import UseEffectLoadingComments from "./components/UseEffectLoadingComments"
import ControlledComponentuseState from "./components/ControlledComponentuseState"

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

      {/* <BooleanExample/>

      <ThemeSelection/> */}

      {/* <DisplayListArray/>
      <hr />

      <AddListArray/>
      <hr />

      <DeleteListArray/>
      <hr /> */}

      {/* <StudentDeatilsObject/>
      <hr />

      <UpdateStudentObject/>
      <hr />

      <EmployeeDetailsObject/>
      <hr /> */}

      {/* <InputState/>
      <hr />
      
      <SearchInput/> */}

      {/* <PracticeQuestions/> */}

      {/* <UseEffectExample/>

      <UseEffectEmptyDarray/>

      <UseEffectWithDarray/>

      <UseEffectDigitalClock/> */}

      {/* <UseEffectApiFetch/> */}

      {/* <UseEffectLoadingComments/> */}

      <ControlledComponentuseState/>

    </>
  )
}

export default App
