import React from "react";
import { Link } from "react-router-dom";
import "./Portfolio.scss";

class Portfolio extends React.Component<any> {
  state = {
    activeSide: "none", // Initial state: none
    showHint: false, // Show hint animation
  };

  inactivityTimer: NodeJS.Timeout | null = null;
  webLinkRef = React.createRef<HTMLAnchorElement>();
  gameLinkRef = React.createRef<HTMLAnchorElement>();

  componentDidMount() {

  }

  componentWillUnmount() {
    if (this.inactivityTimer) clearTimeout(this.inactivityTimer);
  }

  // Starts a cycle where the hint animation repeats every 5 seconds after it ends
  startHintCycle = () => {
    if (this.inactivityTimer) clearTimeout(this.inactivityTimer);
    this.inactivityTimer = setInterval(() => {
      if (this.state.activeSide === "none") {
        this.setState({ showHint: true });

        // Disable the hint after animation completes
        setTimeout(() => {
          this.setState({ showHint: false });
        }, 2000); // Hint animation duration
      }
    }, 7000); // 7 seconds = 2s animation + 5s wait
  };

  // Reset the hint cycle when the user interacts
  resetHintCycle = () => {
    this.setState({ showHint: false });
    if (this.inactivityTimer) clearInterval(this.inactivityTimer);

  };

  // Handle keydown events for arrow keys and Enter
  handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.target !== event.currentTarget) return;

    if (event.key === "ArrowLeft") this.setState({ activeSide: "web", showHint: false });
    if (event.key === "ArrowRight") this.setState({ activeSide: "game", showHint: false });
    if (event.key === "Enter") this.handleEnter();
    this.resetHintCycle();
  };

  // Handle navigation based on the active side
  handleEnter = () => {
    const { activeSide } = this.state;
    if (activeSide === "web") this.webLinkRef.current?.click();
    if (activeSide === "game") this.gameLinkRef.current?.click();
  };

  // Reset the controller to the center on mouse leave
  handleMouseLeave = () => {
    this.setState({ activeSide: "none", showHint: false });
    this.resetHintCycle();
  };

  // Handle mouse enter to reset inactivity
  handleMouseEnterSide = (side: "web" | "game") => {
    this.setState({ activeSide: side, showHint: false });
    this.resetHintCycle();
  };

  render() {
    const { activeSide, showHint } = this.state;

    return (
      <div
        className="portfolio"
        tabIndex={0}
        onKeyDown={this.handleKeyDown}
        onMouseLeave={this.handleMouseLeave} // Reset controller position on mouse leave
      >
        <h1 className="sr-only">Portfolio</h1>
        {/* Left Side: Web Development */}
        <Link to="/my-portfolio/web" ref={this.webLinkRef} onFocus={() => this.handleMouseEnterSide("web")} className={`side web ${activeSide === "web" ? "active" : ""}`} onMouseEnter={() => this.handleMouseEnterSide("web")}>
          <h2 className="title">Web Development</h2>
        </Link>

        {/* Controller */}
        <div className={`controller ${activeSide} ${showHint ? "hint" : ""}`}>
          <img
            src={`${process.env.PUBLIC_URL}/assets/images/icons/Controller.svg`}
            alt=""
            className="controller-image"
          />
        </div>

        {/* Right Side: Game Development */}
        <Link to="/my-portfolio/game" ref={this.gameLinkRef} onFocus={() => this.handleMouseEnterSide("game")} className={`side game ${activeSide === "game" ? "active" : ""}`} onMouseEnter={() => this.handleMouseEnterSide("game")}>
          <h2 className="title">Game Development</h2>
        </Link>

        {/* Friendly Indicator */}
        <div className="friendly-indicator">
          <p>Pick your interest: Web wizardry or game magic? 🧙🎮</p>
        </div>
      </div>
    );
  }
}

export default Portfolio;
