import React, { Component } from "react";
import '../styles/App.css';

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      renderBall: false,
      posi: 10,
      ballPosition: { left: "10px", top: "10px", position: "absolute" }
    };

    this.renderChoice = this.renderBallOrButton.bind(this);
    this.buttonClickHandler = this.buttonClickHandler.bind(this);
    this.handleKeyDown = this.handleKeyDown.bind(this);
  }

  buttonClickHandler() {
    this.setState({ renderBall: true });
  }

  handleKeyDown(e) {
    if (e.key === "ArrowRight") {
      this.setState((prevState) => {
        const newPos = prevState.posi + 10;
        return {
          posi: newPos,
          ballPosition: {
            ...prevState.ballPosition,
            left: `${newPos}px`
          }
        };
      });
    }
  }

  renderBallOrButton() {
    if (this.state.renderBall) {
      return <div className="ball" style={this.state.ballPosition}></div>;
    } else {
      return (
        <button
          style={{
            position: "absolute",
            top: "10px",
            left: `${this.state.posi}px`
          }}
          onClick={this.buttonClickHandler}
        >
          Start
        </button>
      );
    }
  }

  componentDidMount() {
    // initial mount (do nothing like useEffect)
  }

  componentDidUpdate(prevProps, prevState) {
    // mimic useEffect([visible])
    if (prevState.renderBall !== this.state.renderBall) {
      if (this.state.renderBall) {
        document.addEventListener("keydown", this.handleKeyDown);
      } else {
        document.removeEventListener("keydown", this.handleKeyDown);
      }
    }
  }

  componentWillUnmount() {
    document.removeEventListener("keydown", this.handleKeyDown);
  }

  render() {
    return (
      <div className="playground" style={{ position: "relative" }}>
        {this.renderBallOrButton()}
      </div>
    );
  }
}

export default App;
