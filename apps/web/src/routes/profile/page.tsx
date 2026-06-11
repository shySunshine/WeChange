import { Helmet } from '@modern-js/runtime/head';

const Profile = () => (
  <>
    <Helmet>
      <title>weChange — Profile</title>
    </Helmet>
    <div style={{ padding: 24 }}>
      <h1>Profile</h1>
      <p>Your personal fitness journey and posts.</p>
    </div>
  </>
);

export default Profile;
