// Child of Packing Component

export default function Item({
  id,
  quantity,
  description,
  packed,
  onDeleteItem,
  onToggleItems,
}) {
  return (
    <li>
      <input
        type="checkbox"
        value={id}
        onChange={() => onToggleItems(id)}
      ></input>
      <span style={packed ? { textDecoration: 'line-through' } : {}}>
        {quantity} {description}
      </span>
      <button onClick={() => onDeleteItem(id)}>❌</button>
    </li>
  );
}
