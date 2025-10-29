function Container(props) {

  const cardStyle = {
    backgroundColor: props.color,
    padding: "10px",
    borderRadius: "10px",
  }

  console.log(props)

  return (
    <div style={cardStyle}>
      {props.children}
    </div>
  )
}
export default Container