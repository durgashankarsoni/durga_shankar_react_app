import Header from "./Header";
import AddButton from "./AddButton";

const TopBar = ({ onOpenAdd }) => {
  return (
    <div className="top-bar">
      <Header />
      <AddButton onOpenAdd={onOpenAdd} />
    </div>
  );
};

export default TopBar;