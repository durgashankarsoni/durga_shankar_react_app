const DeleteButton = ({ id, onDelete }) => {
  function handleDeleteClick() {
    const ok = window.confirm("Are you sure you want to delete this picture?");
    if (ok) {
      onDelete(id);
    }
  }

  return (
    <button className="btn btn-delete" onClick={handleDeleteClick}>
      Delete
    </button>
  );
};

export default DeleteButton;