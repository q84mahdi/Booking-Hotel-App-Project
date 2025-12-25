import "./App.css";
import { Toaster } from "react-hot-toast";
import { Route, Routes } from "react-router-dom";
import { HotelsProvider } from "./Contexts/HotelsContext";
import { BookmarksProvider } from "./Contexts/BookmarksContext";
import { AuthProvider } from "./Contexts/AuthContext";

import AppLayout from "./Components/AppLayout/AppLayout";
import LocationList from "./Components/LocationList/LocationList";
import Login from "./Components/Login/Login";
import HotelLayout from "./Components/HotelLayout/HotelLayout";
import Hotels from "./Components/Hotels/Hotels";
import SingleHotel from "./Components/SingleHotel/SingleHotel";
import BookmarkLayout from "./Components/BookmarkLayout/BookmarkLayout";
import Bookmarks from "./Components/Bookmarks/Bookmarks";
import SingleBookmark from "./Components/SingleBookmark/SingleBookmark";
import AddNewBookmark from "./Components/AddNewBookmark/AddNewBookmark";
import ProtectedRoute from "./Components/ProtectedRoute/ProtectedRoute";

function App() {
  return (
    <HotelsProvider>
      <BookmarksProvider>
        <AuthProvider>
          <Toaster />
          <Routes>
            <Route path="/" element={<AppLayout />}>
              <Route index element={<LocationList />} />

              <Route path="/login" element={<Login />} />

              <Route path="/hotels" element={<HotelLayout />}>
                <Route index element={<Hotels />} />
                <Route path=":id" element={<SingleHotel />} />
              </Route>

              <Route
                path="/bookmarks"
                element={
                  <ProtectedRoute>
                    <BookmarkLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<Bookmarks />} />
                <Route path=":id" element={<SingleBookmark />} />
                <Route path="add" element={<AddNewBookmark />} />
              </Route>
            </Route>
          </Routes>
        </AuthProvider>
      </BookmarksProvider>
    </HotelsProvider>
  );
}

export default App;
