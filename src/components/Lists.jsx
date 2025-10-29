// rfce
// rfc

function Lists() {

  // let myVariable = "Bob"
  // let myVariable = {username: "bob", age: 28}

  let myVariable = ["banana", "apple", "orange", "pear", "banana"]
  // let myVariable = [(<p>banana</p>), (<p>apple</p>), (<p>orange</p>), (<p>pear</p>)]

  // let infoToRender = myVariable.map((eachFruit) => {
  //   return (<p>{eachFruit}</p>)
  // })
  // console.log(infoToRender)

  // for (let i = 0; i < myVariable.length; i++) {
  //   console.log(myVariable[i])
  //   return (
  //     <p>{myVariable[i]}</p>
  //   )
  // }


  return (
    <div>
      
      <h1>Lists</h1>

      {/* <p>{myVariable.username}</p>
      <p>{myVariable.age}</p> */}

      {myVariable.map((eachFruit, index) => {
        return (<div key={index}>
          <p>{eachFruit}</p>
          <p>...</p>
        </div>)
      })}

      {/* {myVariable.map(eachFruit => <p>{eachFruit}</p>)} */}

    </div>
  )
}

export default Lists