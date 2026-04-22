import React, { Component } from 'react'

class Classcomp3 extends Component {
  state = {
    name: "Ritik"
  }

  changeName = () => {
    this.setState({ name:this.state.name ="Pratik"})
  }

  render() {
    return (
      <>
        <h1>Classcomp3</h1>
        <h2>Good Morning {this.state.name}</h2>

        <button onClick={this.changeName}>
          Change Name
        </button>
      </>
    )
  }
}

export default Classcomp3

