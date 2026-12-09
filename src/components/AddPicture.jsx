import { useState } from "react";

const AddPicture = ({ onAdd, onCancel }) => {
  const [data, setData] = useState({
    title: "",
    url: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setData({
      ...data,
      [name]: value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (data.title.trim() === "") {
      alert("Please enter a picture title.");
      return;
    }

    if (data.url.trim() === "" || !data.url.startsWith("http")) {
      alert("Please enter a valid URL starting with http or https.");
      return;
    }

    onAdd(data);
    setData({ title: "", url: "" });
  }

  return (
    <form className="picture-form" onSubmit={handleSubmit}>
      <h2>Add Picture</h2>

      <div className="form-group">
        <label>Picture Title</label>
        <input
          type="text"
          name="title"
          placeholder="Enter Picture Title"
          value={data.title}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label>Picture Url</label>
        <input
          type="text"
          name="url"
          placeholder="https://picsum.photos/seed/10/600"
          value={data.url}
          onChange={handleChange}
        />
      </div>

      <div className="form-buttons">
        <button type="submit" className="btn btn-save">
          Save
        </button>
        <button type="button" className="btn btn-cancel" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
};

export default AddPicture;