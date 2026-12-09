const AddButton = ({ onOpenAdd }) => {
  return (
    <button className="btn btn-add" onClick={onOpenAdd}>
      + Add Picture
    </button>
  );
};

export default AddButton;