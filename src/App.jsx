import { MyName } from "./MyName";
import { useState } from "react";
import { CORE_CONCEPTS } from "./data.js";
import {Header} from "./components/Header/Header.jsx"
import { CoreConcepts } from "./components/CoreConcepts.jsx";
import TabButton from "./components/tabButton.jsx";
import {EXAMPLES} from './data.js';
function App() {

// Destructuring an stateArray will yield exactly two elements. 

const [selectedTopic,setSelectedTopic] = useState(); //useState('components'); initializes the component as state else error

  function handleselect(selectedButton) {
    //selectedButton => 'components''jsx''props''state'
console.log("Hello tab_button - Eventhandler FROM app.jsx PROPS");
setSelectedTopic(selectedButton);
console.log(selectedTopic); // Update to Hook is called once the end of scope is reached, hence the console log will not show the newly updated state but the older state.
}
//App.JSX <TabButton onSelect = {handleselect}> Comparison </TabButton>
//TabButton.JSX      <li><button onClick={onSelect}> {children} </button></li>);
//            <TabButton onSelect = {handleselect}> COMPONENTS </TabButton>
//            <TabButton onSelect = {handleselect}> JSX </TabButton>
//            <TabButton onSelect = {handleselect}> PROPS </TabButton>
//            <TabButton onSelect = {handleselect}> STATE </TabButton>
let tabContent = <p>Please select a topic.</p>;

if (selectedTopic)
{
  tabContent = <div id="tab-content">
            <h3>{EXAMPLES[selectedTopic].title}</h3>
            <p>{EXAMPLES[selectedTopic].description}</p>
            <pre>
              <code>{EXAMPLES[selectedTopic].code}</code>
            </pre>
          </div>
}


  return (
    <div>

      <MyName/>
      <Header/>
      <main>
        <section id = "core-concepts">
        <h2>Core Concepts</h2>
        <ul>
          {CORE_CONCEPTS.map((conceptItem) => ( <CoreConcepts key = {conceptItem.title} {...conceptItem}/>))}
        </ul>

        </section>
        <section id="examples"> 
          <h2>Examples</h2>
          <menu>
            <TabButton isSelected={selectedTopic == 'components'}
             onSelect = {() => handleselect('components')}> Components </TabButton>
            <TabButton isSelected={selectedTopic == 'jsx'}
            onSelect = {() => handleselect('jsx')}> JSX </TabButton>
            <TabButton isSelected={selectedTopic == 'props'}
            onSelect = {() => handleselect('props')}> Props </TabButton>
            <TabButton isSelected={selectedTopic == 'state'}
            onSelect = {() => handleselect('state')}> State </TabButton>
          </menu>
          {tabContent}
        </section>
            
      </main>
    </div>
  );
}

export default App;
