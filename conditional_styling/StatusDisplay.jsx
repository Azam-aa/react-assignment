import React, { Component } from "react";

class StatusDisplay extends Component {
  render() {
    const { status } = this.props;
    let statusStyle = {};

    switch (status) {
      case "success":
        statusStyle = { color: "green", fontWeight: "bold" };
        break;
      case "error":
        statusStyle = { color: "red", fontWeight: "bold" };
        break;
      case "warning":
        statusStyle = { color: "orange", fontWeight: "bold" };
        break;
      default:
        statusStyle = { color: "gray" };
    }

    return (
      <p style={statusStyle}>Status: {status}</p>
    );
  }
}

export default StatusDisplay;
