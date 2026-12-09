import { useState } from "react";

const EditPicture = ({ editItem, onUpdate, onCancel }) => {
  const [data, setData] = useState({
    title: editItem.title,
    url: editItem.url,
  });

  function handleChange(ev){
        const{name,value}=ev.target;
        setData({...data,[name]:value});
    }

 function handleSubmit(ev) {
    ev.preventDefault();

    if (data.title.trim() === "") {
      alert("Please enter a picture title.");
      return;
    }

    if (data.url.trim() === "" || !data.url.startsWith("http")) {
      alert("Please enter a valid URL starting with http or https.");
      return;
    }

    onUpdate(editItem.id, data);
  }

  return (
    <form className="picture-form" onSubmit={handleSubmit}>
      <h2>Edit Picture</h2>

      <div className="form-group">
        <label>Picture Title</label>
        <input type="text" name="title"value={data.title} onChange={handleChange}/>
      </div>

      <div className="form-group">
        <label>Picture URL</label>
        <input type="text" name="url" value={data.url} onChange={handleChange} />
      </div>

      <div className="form-buttons">
        <button type="submit" className="btn btn-save">
          Update
        </button>
        <button type="button" className="btn btn-cancel" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
};

export default EditPicture;






