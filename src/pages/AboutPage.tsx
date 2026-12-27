export const AboutPage = () => {
  return (
    <section className="about-page">
      <h1>About Mini-Shop</h1>
      <p>
        This demo store separates state by update frequency: global UI theme lives in React Context,
        while products and persisted cart items live in Zustand with selective subscriptions.
      </p>
    </section>
  );
};
