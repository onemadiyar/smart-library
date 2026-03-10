import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { HomeScreen } from "./components/screens/HomeScreen";
import { SearchScreen } from "./components/screens/SearchScreen";
import { MapScreen } from "./components/screens/MapScreen";
import { ProfileScreen } from "./components/screens/ProfileScreen";
import { AIChatScreen } from "./components/screens/AIChatScreen";
import { BookDetailScreen } from "./components/screens/BookDetailScreen";
import { FAQScreen } from "./components/screens/FAQScreen";
import { AdminLoginScreen } from "./components/screens/AdminLoginScreen";
import { AdminDashboardScreen } from "./components/screens/AdminDashboardScreen";
import { ElectronicLibraryScreen } from "./components/screens/ElectronicLibraryScreen";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: HomeScreen },
      { path: "search", Component: SearchScreen },
      { path: "map", Component: MapScreen },
      { path: "ai-chat", Component: AIChatScreen },
      { path: "profile", Component: ProfileScreen },
      { path: "book/:id", Component: BookDetailScreen },
      { path: "faq", Component: FAQScreen },
      { path: "e-library", Component: ElectronicLibraryScreen },
    ],
  },
  {
    path: "/admin",
    Component: AdminLoginScreen,
  },
  {
    path: "/admin/dashboard",
    Component: AdminDashboardScreen,
  },
]);
