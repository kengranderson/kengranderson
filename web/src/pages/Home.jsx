import { Page } from '../components/Layout.jsx';
import { Closing, Link, useHref, Video } from '../components/ui.jsx';

// "The Cover": name across the top, the banner and the mission, the video, then the receipts in date order.
export default function Home(props) {
  const { hero, video, receipts, flagship, routes } = props;
  const href = useHref();
  return (
    <Page props={props} current="home">
      <section className="cv-hero">
        <div className="wrap">
          <h1 className="cv-name">{props.name}</h1>
          <div className="cv-hero__grid">
            <div className="cv-hero__text">
              <div className="stack-sm">
                <p className="cv-creator">{hero.creator}</p>
                <img className="cv-sign" src={href(hero.signage)} alt={hero.signageAlt} width="539" height="340" />
              </div>
              <p className="cv-mission">{hero.mission}</p>
              <p className="cv-outcome">{hero.outcome}</p>
              <p><a className="btn btn--red" href="#receipts">{hero.button}</a></p>
              <p className="cv-attitude">{hero.attitude}</p>
            </div>
            <figure className="cv-face">
              <img src={href(hero.photo)} alt={hero.photoAlt} width="900" height="863" />
              <figcaption className="caption">{hero.caption}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="band band--stone band--rule" id="video">
        <div className="wrap"><div className="cv-video">
          <Video id={video.youtube} title={video.title} poster={video.poster} large caption={<span>{video.caption}</span>} />
        </div></div>
      </section>

      <section className="wrap cv-receipts" id="receipts">
        <div className="title-row title-row--split cv-receipts__head">
          <h2 className="cv-h2">{receipts.title}</h2>
          <p className="kicker">{receipts.note}</p>
        </div>
        {receipts.items.map((r, i) => (
          <div key={r.slug}>
            <article className={`cv-feature${i % 2 ? ' is-flipped' : ''}`}>
              <div className="cv-feature__text">
                <div>
                  {r.since && <p className="cv-since">Since</p>}
                  <p className="cv-year">{r.year}</p>
                </div>
                <h3 className="kicker">{r.title}</h3>
                <p className="cv-line">{r.line}</p>
                <p className="cv-what">{r.text}</p>
                <p><Link to={r.path} className="text-cta">View the project →</Link></p>
              </div>
              <figure className={`cv-feature__shot${r.narrow ? ' is-narrow' : ''}`}>
                <div className="cv-shot"><img src={href(r.image)} alt={r.imageAlt} loading="lazy" /></div>
                <figcaption className="caption">{r.caption}</figcaption>
              </figure>
            </article>
            {r.slug === receipts.questionAfter && (
              <div className="cv-consider">
                <p className="kicker red">Consider this</p>
                <p className="cv-question">{receipts.question}</p>
              </div>
            )}
          </div>
        ))}
      </section>

      {flagship && (
        <section className="band band--red">
          <div className="wrap cv-now">
            <div className="stack">
              <p className="cv-year cv-year--light">{flagship.year}</p>
              <h3 className="kicker">{flagship.title}</h3>
              <h2 className="cv-h2">{flagship.line}</h2>
              <p className="cv-what">{flagship.text}</p>
              <p><Link to={flagship.path} className="btn btn--light">View the project</Link></p>
            </div>
            <figure>
              <div className="cv-shot"><img src={href(flagship.image)} alt={flagship.imageAlt} loading="lazy" /></div>
              <figcaption className="caption cv-caption-light">{flagship.caption}</figcaption>
            </figure>
          </div>
        </section>
      )}

      <section className="band">
        <nav className="wrap cv-routes" aria-label="Explore">
          {routes.map((r) => (
            <Link key={r.page} to={r.path}><span className="cv-routes__title">{r.label}</span><span>{r.text}</span></Link>
          ))}
        </nav>
      </section>

      <Closing {...props.closing} />
    </Page>
  );
}
