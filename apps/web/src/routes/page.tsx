import { Helmet } from '@modern-js/runtime/head';

const Home = () => (
  <>
    <Helmet>
      <title>weChange — Home</title>
    </Helmet>
    <div style={{ padding: 24 }}>
      <h1>Welcome to weChange</h1>
      <p>A platform to share and discuss fitness experiences.</p>
    </div>
  </>
);

export default Home;
