import React, { Component } from "react";

class ColorChangingButton extends Component {
  state = {
    color: "lightblue",
  };

  handleClick = () => {
    this.setState((prevState) => ({
      color: prevState.color === "lightblue" ? "lightgreen" : "lightblue",
    }));
  };

  render() {
    const buttonStyle = {
      backgroundColor: this.state.color,
      border: "none",
      padding: "10px 20px",
      borderRadius: "5px",
      cursor: "pointer",
      color: "black",
    };

    return (
      <button style={buttonStyle} onClick={this.handleClick}>
        Click Me to Change Color
      </button>
    );
  }
}

export default ColorChangingButton;