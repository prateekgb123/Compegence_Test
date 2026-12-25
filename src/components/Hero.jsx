export default function Hero({ postCount, authorCount }) {
  const browsePosts = () => {
    document.getElementById('posts').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero">
      <div className="hero__content">
        <h1>What the Compegence team is writing and talking about</h1>
        <p className="hero__lead">
          Read posts from every author on the team, see who wrote them and follow the comments underneath.
        </p>
        <button type="button" className="button" onClick={browsePosts}>
          Browse all posts
        </button>
        <div className="hero__stats">
          <div>
            <strong>{postCount}</strong>
            <span>Posts</span>
          </div>
          <div>
            <strong>{authorCount}</strong>
            <span>{authorCount === 1 ? 'Author' : 'Authors'}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
