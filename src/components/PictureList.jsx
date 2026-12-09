import PictureCard from "./PictureCard";

const PictureList = ({ pictures, onStartEdit, onDelete }) => {
  if (pictures.length === 0) {
    return (
      <p className="empty-msg">
        No pictures available. Click "+ Add Picture" to add one!
      </p>
    );
  }

  return (
    <div className="grid">
      {pictures.map((item, indx) => (
        <PictureCard
          key={item.id || indx}
          picture={item}
          onStartEdit={onStartEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default PictureList;