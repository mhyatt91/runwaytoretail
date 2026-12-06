import "./Prototype.css";

function Prototype({ item }) {
  return (
    <li className="card">
      <img className="card__image" src={item.link} alt={item.name} />
      <h2 className="card__name">{item.name}</h2>
      <button className="card_call-btn">Book Call</button>
    </li>
  );
}
export default Prototype;
