import DeleteButton from "./DeleteButton";

const PictureCard = ({ picture, onStartEdit, onDelete }) => {
  return (
    <div className="card">
      <img
        src={picture?.url || picture?.thumbnailUrl}
        alt={picture?.title}
        className="card-img"
      />
      <div className="card-body">
        <h3 className="card-title">{picture?.title}</h3>
        <div className="card-buttons">
          <button className="btn btn-edit" onClick={() => onStartEdit(picture)}>
            Edit
          </button>
          <DeleteButton id={picture.id} onDelete={onDelete} />
        </div>
      </div>
    </div>
  );
};

export default PictureCard;