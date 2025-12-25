import { createContext, useContext, useEffect, useReducer } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import type { BookmarkType } from "../Types/BookmarkType";

// Types Definition
interface BookmarksContextType {
  bookmarks: BookmarkType[];
  currentBookmark: BookmarkType;
  error: string;
  isLoading: boolean;
  getSingleBookmark: (id: number) => void;
  createBookmark: (newBookmark: BookmarkType) => void;
  deleteBookmark: (id: number) => void;
}
interface InitialStateType {
  bookmarks: BookmarkType[];
  currentBookmark: BookmarkType;
  error: string;
  isLoading: boolean;
}

type LoadingAction = { type: "loading" };
type BookmarksLoadedAction = {
  type: "bookmarks/loaded";
  payload: BookmarkType[];
};
type BookmarkLoadedAction = { type: "bookmark/loaded"; payload: BookmarkType };
type BookmarkCreatedAction = {
  type: "bookmark/created";
  payload: BookmarkType;
};
type BookmarkDeletedAction = { type: "bookmark/deleted"; payload: number };
type RejectedAction = { type: "rejected"; payload: string };
type Action =
  | LoadingAction
  | BookmarksLoadedAction
  | BookmarkLoadedAction
  | BookmarkCreatedAction
  | BookmarkDeletedAction
  | RejectedAction;

// Data initialization
const BookmarksContext = createContext<BookmarksContextType>(
  {} as BookmarksContextType
);

const Base_Url = "https://booking-hotel-app-api-eight.vercel.app/bookmarks";

const Initial_State: InitialStateType = {
  bookmarks: [],
  currentBookmark: {} as BookmarkType,
  error: "",
  isLoading: false,
};

// Reducer Function
function bookmarkReducer(
  state: Omit<
    BookmarksContextType,
    "getSingleBookmark" | "createBookmark" | "deleteBookmark"
  >,
  action: Action
) {
  switch (action.type) {
    case "loading":
      return {
        ...state,
        isLoading: true,
      };

    case "bookmarks/loaded":
      return {
        ...state,
        bookmarks: action.payload,
        isLoading: false,
      };

    case "bookmark/loaded":
      return {
        ...state,
        currentBookmark: action.payload,
        isLoading: false,
      };

    case "bookmark/created":
      return {
        ...state,
        bookmarks: [...state.bookmarks, action.payload],
        currentBookmark: action.payload,
        isLoading: false,
      };

    case "bookmark/deleted":
      return {
        ...state,
        bookmarks: state.bookmarks.filter(
          (item) => item.id !== action.payload.toString()
        ),
        isLoading: false,
      };

    case "rejected":
      return {
        ...state,
        error: action.payload,
        isLoading: false,
      };

    default:
      throw new Error("Unknown action");
  }
}

// Provider Component
export function BookmarksProvider({ children }: { children: React.ReactNode }) {
  const [{ bookmarks, currentBookmark, error, isLoading }, dispatch] =
    useReducer(bookmarkReducer, Initial_State);

  useEffect(() => {
    async function getBookmarks() {
      try {
        dispatch({ type: "loading" });
        const { data } = await axios.get<BookmarkType[]>(`${Base_Url}`);
        dispatch({ type: "bookmarks/loaded", payload: data });
      } catch (error: any) {
        toast.error(error?.message);
        dispatch({ type: "rejected", payload: error?.message });
      }
    }

    getBookmarks();
  }, []);

  async function getSingleBookmark(id: number) {
    if (currentBookmark?.id === id.toString()) return;

    try {
      dispatch({ type: "loading" });
      const { data } = await axios.get<BookmarkType>(`${Base_Url}/${id}`);
      dispatch({ type: "bookmark/loaded", payload: data });
    } catch (error: any) {
      toast.error(error?.message);
      dispatch({ type: "rejected", payload: error?.message });
    }
  }

  async function createBookmark(newBookmark: BookmarkType) {
    try {
      dispatch({ type: "loading" });
      const { data } = await axios.post<BookmarkType>(Base_Url, newBookmark);
      dispatch({ type: "bookmark/created", payload: data });
    } catch (error: any) {
      toast.error(error?.message);
      dispatch({ type: "rejected", payload: error?.message });
    }
  }

  async function deleteBookmark(id: number) {
    try {
      dispatch({ type: "loading" });
      await axios.delete(`${Base_Url}/${id}`);
      dispatch({ type: "bookmark/deleted", payload: id });
    } catch (error: any) {
      toast.error(error?.message);
      dispatch({ type: "rejected", payload: error?.message });
    }
  }

  return (
    <BookmarksContext.Provider
      value={{
        bookmarks,
        currentBookmark,
        error,
        isLoading,
        getSingleBookmark,
        createBookmark,
        deleteBookmark,
      }}
    >
      {children}
    </BookmarksContext.Provider>
  );
}

// Custom Hook
export const useBookmarks = () => {
  const context = useContext(BookmarksContext);
  if (context === undefined)
    throw new Error("BookmarksContext was used outside of BookmarksProvider.");
  return context;
};
