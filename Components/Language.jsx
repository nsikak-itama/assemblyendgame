export default function Language({ name, dec, classId }) {
  return (
    <span className={classId} style={dec}>
      <p>{name}</p>
    </span>
  );
}
