export default function TabButton({children, onSelect, isSelected}) {
    return(
 
     <li><button className={isSelected? 'active' : undefined} onClick={onSelect}> {children} </button></li>);
}

/* PROPS VS ATTRIBUTE
<TabButton label = 'Components'/>

export default function TabButton({label}) {
    return <li><button> {label} </button></li>;
}



ADD STATE LISTENERS
IMPERATIVE CODE USING JAVASCRIPT WOULD HANDLE THIS VIA THE DOM ELEMENTS
document.querySelector('button').addEventListener('click', () => {
IN THE CASE OF REACT CODE WE WILL USE DECLARATIVE CODE VIA THEE onClick FUNCTION
onClick support the function type as a value = <button onClick={handleClick}>
this is not just limited to buttons all types of components can have an onClick feature.

})

*/
