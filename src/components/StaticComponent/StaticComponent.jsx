const StaticComponent = () => {
  const items = ["Manzana", "Banana", "Cereza"];

  return (
    <>
      <h1>StaticComponent</h1>
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </>
  );
};

export default StaticComponent;