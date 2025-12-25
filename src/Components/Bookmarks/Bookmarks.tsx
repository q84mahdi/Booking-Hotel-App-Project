import { HiTrash } from "react-icons/hi";
import Loader from "../Loader/Loader";
import { useBookmarks } from "../../Contexts/BookmarksContext";
import ReactCountryFlag from "react-country-flag";
import { Link } from "react-router-dom";
import type { BookmarkType } from "../../Types/BookmarkType";

function Bookmark() {
  const { bookmarks, isLoading, currentBookmark, deleteBookmark } =
    useBookmarks();

  if (isLoading) return <Loader />;

  if (!bookmarks.length)
    return (
      <div
        style={{
          textAlign: "center",
          fontWeight: "bold",
          color: "var(--text-500)",
          marginTop: "2rem",
        }}
      >
        There is no bookmarked location
      </div>
    );

  return (
    <div>
      <h2>Bookmark List</h2>

      <div className="bookmarks-list">
        {bookmarks.map((item) => {
          return (
            <Link
              key={item.id}
              to={`/bookmarks/${item.id}?lat=${item.latitude}&lng=${item.longitude}`}
            >
              <BookmarkItem
                item={item}
                currentBookmark={currentBookmark}
                deleteBookmark={deleteBookmark}
              />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
export default Bookmark;

interface BookmarkItemProps {
  item: BookmarkType;
  currentBookmark: BookmarkType;
  deleteBookmark: (id: number) => void;
}

function BookmarkItem({
  item,
  currentBookmark,
  deleteBookmark,
}: BookmarkItemProps) {
  const handleDelete = (
    e: React.MouseEvent<HTMLButtonElement, MouseEvent>,
    id: string
  ) => {
    e.preventDefault();
    deleteBookmark(Number(id));
  };

  return (
    <div
      className={`bookmark__item ${
        item.id === currentBookmark?.id ? "current-bookmark" : ""
      }`}
    >
      <div>
        <ReactCountryFlag svg countryCode={item.countryCode} />
        &nbsp; <strong>{item.cityName}</strong> &nbsp;
        <span>{item.country}</span>
      </div>
      <button onClick={(e) => handleDelete(e, item.id)}>
        <HiTrash className="trash" />
      </button>
    </div>
  );
}
