export function CoreConcepts({ title, image, description }) {
    return (
      <li>
        <h3>{title}</h3>
        <img src={image} alt="" />
        <p>{description}</p>
      </li>
    );
  }
  