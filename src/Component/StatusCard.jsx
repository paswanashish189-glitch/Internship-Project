function StatusCard({ title, description }) {
  return (
    <div className="status-card">

      <h5>{title}</h5>

      <p>{description}</p>

      <div className="progress"></div>

    </div>
  );
}

export default StatusCard;