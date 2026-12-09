import AddPicture from "./AddPicture";
import EditPicture from "./EditPicture";


const GalleryForms=({
    showAdd,
    editItem,
    onAdd,
    onCancelAdd,
    onUpdate,
    onCancelEdit,
})=>{
    return (
        <>
            {showAdd && (
                <AddPicture onAdd={onAdd} onCancel={onCancelAdd} />
            )}
            
            {editItem !== null && (
                <EditPicture
                    editItem={editItem}
                    onUpdate={onUpdate}
                    onCancel={onCancelEdit}
                />
            )}

        </>
    );
};

export default GalleryForms;