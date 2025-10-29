import characterList from "../data/characters.js"



function Characters() {
  return (
    <div id="character-list" className="container">
        {/* your iteration 2 code here. Below is the structure for each character in the data */}

        {characterList.map((eachCharacter,i) => {
          
          // let theEmojiToUse;
          // if (eachCharacter.name === "splinter") {
          //   theEmojiToUse = "🐀"
          // } else {
          //   theEmojiToUse = "🐢"
          // }

          return (
            <div className="container" key={i} style={{backgroundColor: eachCharacter.color}} >
              <h3>Name: {eachCharacter.name}</h3>
              <p>Weapon: {eachCharacter.weapon}</p>
              <p><span className="emoji">{eachCharacter.name === "splinter" ? "🐀" : "🐢"}</span></p>
              {/* { eachCharacter.name === "raphael" ? <p><span className="emoji">⭐</span></p> : null }  */}

              { eachCharacter.name === "raphael" && <p><span className="emoji">⭐</span></p> }
            </div>
          )
        })}

      </div>
  )
}


export default Characters