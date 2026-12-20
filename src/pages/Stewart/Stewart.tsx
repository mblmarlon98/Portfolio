import { Link } from 'react-router-dom';
import './Stewart.scss';
export default function Stewart() {
  return <article className="stewart-case">
    <header className="stewart-intro">
      <Link to="/my-portfolio/game">Game portfolio</Link>
      <p className="stewart-context">Solo Final Year Project · UOW Malaysia</p>
      <h1>STEWART</h1>
      <p className="stewart-deck">A goofy first-person cabin-service simulator.</p>
      <p>Cabin service, seen from the other side of the trolley. STEWART is my solo Bachelor of Game Development Final Year Project, developed with AI-assisted workflows.</p>
    </header>
    <div className="stewart-body">
      <section><h2>One developer, a full production pipeline</h2>
        <p>My role spans the game’s design and development, with AI assistance across the production workflow. STEWART brings that process into one game project, from early ideas to the work of building an interactive experience.</p>
      </section>
      <section><h2>The research behind the game</h2>
        <p>FYP1 asks what is gained and what is lost when a solo developer uses AI across a full game production pipeline. The focus is the working process: where assistance helps, where human judgement is needed, and what the trade-offs mean for a solo developer.</p>
      </section>
      <section className="stewart-studio"><h2>A window into the workflow</h2>
        <p>The separate AI Game Studio visualises the workflows and automations around the project. It is a companion view of the production process; STEWART is the game.</p>
        <a className="btn btn-white" href="https://gamestudio.mblmodels.com/" target="_blank" rel="noopener noreferrer">Explore AI Game Studio</a>
      </section>
      <Link className="generic-link" to="/my-portfolio/game/projects">Browse all game projects</Link>
    </div>
  </article>;
}
