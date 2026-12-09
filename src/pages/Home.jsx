import { useState, useEffect } from "react";
import TopBar from "../components/TopBar";
import SuccessMessage from "../components/SuccessMessage";
import GalleryForms from "../components/GalleryForms";
import PictureList from "../components/PictureList";

export const Home = () => {
  const [pictures, setPictures] = useState([]);
  const [showAdd, setShowAdd] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function getData() {
      const saved = localStorage.getItem("gallery_photos");

      if (saved !== null) {
        setPictures(JSON.parse(saved));
        return;
      }

      const res = await fetch("https://jsonplaceholder.typicode.com/photos?_limit=6");
      const data = await res.json();
      setPictures(data);
      localStorage.setItem("gallery_photos", JSON.stringify(data));
    }

    getData();
  }, []);

  function saveGallery(updatedList, msg) {
    setPictures(updatedList);
    localStorage.setItem("gallery_photos", JSON.stringify(updatedList));
    setMessage(msg);
  }

  function handleAdd(newData) {
    const newPic = {
      id: Date.now(),
      title: newData.title,
      url: newData.url,
    };
    saveGallery([newPic, ...pictures], "Picture added successfully!");
    setShowAdd(false);
  }

  function handleUpdate(id, updatedData) {
    const updatedList = pictures.map((item) => {
      if (item.id === id) {
        return { ...item, title: updatedData.title, url: updatedData.url };
      }
      return item;
    });
    saveGallery(updatedList, "Picture updated successfully!");
    setEditItem(null);
  }

  function handleDelete(id) {
    const filtered = pictures.filter((item) => item.id !== id);
    saveGallery(filtered, "Picture deleted successfully!");
  }

  function handleOpenAdd() {
    setEditItem(null);
    setShowAdd(true);
    setMessage("");
  }

  function handleStartEdit(picture) {
    setShowAdd(false);
    setEditItem(picture);
    setMessage("");
  }

  return (
    <div className="container">
      <TopBar onOpenAdd={handleOpenAdd} />

      <SuccessMessage message={message} />

      <GalleryForms
        showAdd={showAdd}
        editItem={editItem}
        onAdd={handleAdd}
        onCancelAdd={() => setShowAdd(false)}
        onUpdate={handleUpdate}
        onCancelEdit={() => setEditItem(null)}
      />

      <PictureList
        pictures={pictures}
        onStartEdit={handleStartEdit}
        onDelete={handleDelete}
      />
    </div>
  );
};