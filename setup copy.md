
# CREATE A REACT PROJECT
-------------------------------------------------------------------------------------------------------------------------------------------------
npm install

npm run dev

The React code you write must be transformed into code that can be run into the browser, the optimization and compression of react projects requires the use of tools like Vite to do this transformation. 

-------------------------------------------------------------------------------------------------------------------------------------------------
# PROPS - React allows you to pass data to components via PROPS
--> JSX code that uses a component Sets Props--> Component defines Internal Logic --> Component Function Recieves props
1. PROPS allow all values not just text values. Objects are often accepted too.
<CoreConcepts title="Components" description = "The core UI Building Block of react" image = {componentsImg} /> --> Defining props for a component
2. PROPS is formatted into an object and sent to the component by React in the background. In the component props elements are accessed like Object.
3. props using children this takes a single piece of renderable content. Especially convenient when oassing JSX code as a value to another component.
export default function TabButton(props) {
    return <li><button> {props.children} </button></li>;
}
4. props using attributes takes multiple smaller pieces of information that must be passed. 
export default function TabButton({label}) {
    return <li><button> {label} </button></li>;
}
the "children" prop in React allows you to pass any content—such as text, elements, or components—between your component’s opening and closing tags. 
This feature enables flexible and dynamic usage of components, making it a fundamental aspect of building React applications.

-------------------------------------------------------------------------------------------------------------------------------------------------
# COMP0NENTS
REACT APPS ARE CREATED BY COMBINING COMPONENTS - THESE ARE UI BUILDING BOCKS
COMPONENTS ARE CREATED BY WRAPING A RELATED HTML+CSS+JAVASCRIPT CODE KEEPING IT STORED TOGETHER.
DIFFERENT COMPONENTS ARE DESIGNED TO HANDLE DIFFERENT DATA AND LOGIC.
COMPOMENTS CREATED BY DEVELOPERS MUST BE CAPITAL SO REACT CAN RECOGNIZE THEM ARE USER COMPONENTS AND NOT CONFUSE THEM WITH HTML ELEMENTS
CREATE SMALL BUILDING BLOCKS THAT ARE EVENTUALLY USED TO CREATE A LARGER REACT APPLICATION.
1. Name starts with an uppercase character (MyAppCase), (DescriptiveHeader)
2. Returns renderable content (Return JSX also allowed string, number, boolean, null, array or allowed values)
3. Regular Javascript function to return renderable JSX code
4. React derives a component tree thats then used to perform commands that update the website DOM with the components you use in the JSX code
5. Creating JSX components dynamically with {} variables call with {description}
# Components - first-react proj(MyApp, Header)
6. By Default, react components only execute once. You have to tell React is a component should be executed again.
-------------------------------------------------------------------------------------------------------------------------------------------------
# REACT ESSENTIALS
components can be reused to simplify UI modules creating modular code
App.JSX - Javascript Syntax Extension used to describe & create html elements in Javascript in a declarative way.
JSX:
    <div>
    <h1>Hello word</h1>
    <p>JSX code is awesome ! </p>
    </div>
# BROWSERS DO NOT SUPPORT JSX --> React projects come with a build process that transforms JSX code (behind the sceneces) to code that does work in browsers
import reactImg from './assets/react-core-concepts.png';  <img src={reactImg} alt="Stylized atom" />
Pathways can be converted to javascript variables and this method is prefererable for retaining pathways.
PROPS parameter is sent by React since it is react who will call the component functions. react will call the functions in the background while we use the components at html elements
Essential pattern within JS components for event handling.
We are passing a pointer of this handleSelect function, we are passing a value you could say to the onSelect PROP. 
And in our custom component we are then again forwarding that function to the onClick PROP.
And then ultimately when the the button is clicked it is ultimately the handleSelect fucntion within the app component that is going to be triggered.
//App.JSX <TabButton onSelect = {handleselect}> Comparison </TabButton>
//TabButton.JSX      (<li><button onClick={onSelect}> {children} </button></li>);
Can display arrays of JSC code {}
1. Building User interfaces using Components.
2. Using,Sharing & Outputting Data.
3. Handling User Events.
4. Building Interface UIs with State.
-------------------------------------------------------------------------------------------------------------------------------------------------
# ADD EVENT LISTENERS
IMPERATIVE CODE USING JAVASCRIPT WOULD HANDLE THIS VIA THE DOM ELEMENTS
document.querySelector('button').addEventListener('click', () => {}
IN THE CASE OF REACT CODE WE WILL USE DECLARATIVE CODE VIA THEE onClick FUNCTION

onClick support the function type as a value = <button onClick={handleClick}>
this is not just limited to buttons all types of components can have an onClick feature.
WE DO NOT USE handleClick() Since this will incorrectly run the function as a it is assigned to the button object. 
Instead we want REACTJS to run the function when we click the button.
  function handleselect() {
    console.log("Hello tab_button - Eventhandler FROM app.jsx PROPS");
  }

//            <TabButton onSelect = {handleselect}> COMPONENTS </TabButton>
//            <TabButton onSelect = {handleselect}> JSX </TabButton>
//            <TabButton onSelect = {handleselect}> PROPS </TabButton>
//            <TabButton onSelect = {handleselect}> STATE </TabButton>
Essential pattern within JS components for event handling.
We are passing a pointer of this handleSelect function, we are passing a value you could say to the onSelect PROP. 
And in our custom component we are then again forwarding that function to the onClick PROP.
And then ultimately when the the button is clicked it is ultimately the handleSelect fucntion within the app component that is going to be triggered.
//App.JSX <TabButton onSelect = {handleselect}> Comparison </TabButton>
//TabButton.JSX      <li><button onClick={onSelect}> {children} </button></li>);

if you wanna define a function  that should be executed upon an event, but you also want to control how its going to be called and which arguments are going to be passed to it.
            <TabButton onSelect = {() => handleselect('components')}> COMPONENTS </TabButton>
            <TabButton onSelect = {() => handleselect('jsx')}> COMPONENTS </TabButton>
            <TabButton onSelect = {() => handleselect('props')}> COMPONENTS </TabButton>
            <TabButton onSelect = {() => handleselect('state')}> COMPONENTS </TabButton>
wrapping the event handling function in another function ensures that it is only executed when the event occurs, preventing premature execution during the component's rendering.'
This approach allows you to control the arguments passed, aligning perfectly with Reacts event handling principles.
Essential pattern within JS components for event handling with controlled output and parameters.

React provides built-in props like onClick that enable you to specify event handlers directly on elements, ensuring that functions are triggered when events occur. This approach makes it easy to manage user interactions within your components.
-------------------------------------------------------------------------------------------------------------------------------------------------
# ACTIVE STATE IN REACT
1.  By Default, react components only execute once. You have to tell React is a component should be executed again.
2. # How it checks if UI Updates are needed
REACT compares the old output of the component function to the new output and applies any differences to the web UI.
Web Loading will activate the App.JSX Module, which will then be updated when REACT recognizes a UI state change. 
2. # STATE - Registering state Variables that are handled by react, and updated by React functions that will cause an update to the UI.
    # import {useState} from 'react';
3. # Hooks - These Functions start with USE (Technically regular functions that utilize useState())
    # Must be called on the top level of the component function.
    # Must be called within React component functions or within other React Hooks. 
    # These allow us to manage some component specific state.
    # ONLY CALL IN COMPONENT FUNCTIONS OR ON THE HIGHEST LEVEL
    # NEVER CALL IN NESTED CODE STATEMENTS
    # HOOK --- useState();
    # Destructuring an stateArray will yield exactly two elements. 
 # const [selectedTopic,setSelectedTopic] = useState('Please click a button');
3. # Managing State of Hooks 
# const [counter,secCounter] = useState(0) ma
  # Current State Value: counter refers to the current state value. May change if the component function is executed again.
  # State Updating function: State updating the stored value & informs React to re-execute the component function in which useState() was called.
  # (0) initial state value
4. Derived State / Computed Calues
 # Computed values are values that shouldn't be managed as separate state since they can be derived from other state.
computed values are derived from existing state, which means they don’t need to be stored separately. By avoiding unnecessary state management for these values, you streamline your component, ensuring it remains efficient and easier to maintain.
# index.jsx
index
------------------------------------------------------------------------------------------------------------------------------------------------
const entryPoint = document.getElementById("root"); Acts as the main entry point of the react App
ReactDOM.createRoot(entryPoint).render(<App />); ReactDOM libraries is ultimately what is responsible for rendering the app component through the app component.     <div id="root"></div> Is the existing html root element that is called to create our react project. React renders the App.jsx component and all related components through the createRoot.render<App /> this is our main React component that all is rendered through one div components root.
-------------------------------------------------------------------------------------------------------------------------------------------------
