import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import Book from "../pages/Books/Book";
import Homepage from "../pages/homepage/Homepage";
import ErrorPage from "../pages/ErrorPage/ErrorPage";
import BookDetails from "../pages/bookDetails/BookDetails";



export const router = createBrowserRouter([
  {
    path: "/",
    Component : MainLayout, 
    children: [
      { 
        index: true, 
        element: <Homepage />,
      },
      {
        path: "/books", 
        element: <Book />,
      },
      {
        path: "/bookDetails/:bookId",
        element: <BookDetails/>,
        loader: () => fetch("/booksData.json"),
      }
    ],
    errorElement: <ErrorPage />
  }
])
