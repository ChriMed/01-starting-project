/* CLASSICAL PROPS USE CASE 
function CoreConcepts(props) {
  return(
    <li>
      <img src={props.image} alt={props.title} />
    <h3>{props.title}</h3>
    
    <p>{props.description}</p>
    
    </li>

  );
}
            <CoreConcepts {...CORE_CONCEPTS[0]}/>
            <CoreConcepts title={CORE_CONCEPTS[1].title} description = {CORE_CONCEPTS[1].description}  image = {CORE_CONCEPTS[1].image} />
            <CoreConcepts title={CORE_CONCEPTS[2].title} description = {CORE_CONCEPTS[2].description}  image = {CORE_CONCEPTS[2].image} />
            <CoreConcepts title={CORE_CONCEPTS[3].title} description = {CORE_CONCEPTS[3].description}  image = {CORE_CONCEPTS[3].image} />
  
*/
// DESTRUCTUED PROPS USE CASE
export function CoreConcepts({image,title,description} = props) {
  return(
    <li>
      <img src={image} alt={title} />
    <h3>{title}</h3>
    
    <p>{description}</p>
    
    </li>

  );
}
/*
//Partial with Rest operator
function CoreConcepts({image, ...props} = props) {
  return(
    <li>
      <img src={image} alt={props.title} />
    <h3>{props.title}</h3>
    
    <p>{props.description}</p>
    
    </li>

  );
}
CLASSICAL PROPS USE CASE 
function CoreConcepts(props) {
  return(
    <li>
      <img src={props.image} alt={props.title} />
    <h3>{props.title}</h3>
    
    <p>{props.description}</p>
    
    </li>

  );
}

// DESTRUCTUED PROPS USE CASE
function CoreConcepts({image,title,description} = props) {
  return(
    <li>
      <img src={image} alt={title} />
    <h3>{title}</h3>
    
    <p>{description}</p>
    
    </li>

  );
}
//Partial with Rest operator
function CoreConcepts({image, ...props} = props) {
  return(
    <li>
      <img src={image} alt={props.title} />
    <h3>{props.title}</h3>
    
    <p>{props.description}</p>
    
    </li>

  );
}
*/