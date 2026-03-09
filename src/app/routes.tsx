import { createBrowserRouter } from "react-router";
import { RootLayout } from "./layouts/RootLayout";
import { HomePage } from "./pages/HomePage";
import { SearchPage } from "./pages/SearchPage";
import { SearchResultsPage } from "./pages/SearchResultsPage";
import { MePage } from "./pages/MePage";
import { ChatPage } from "./pages/ChatPage";
import { ChatRoomPage } from "./pages/ChatRoomPage";
import { ChatSettingsPage } from "./pages/ChatSettingsPage";
import { WalletPage } from "./pages/WalletPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: HomePage,
      },
      {
        path: "chat",
        Component: ChatPage,
      },
      {
        path: "chat/:id",
        Component: ChatRoomPage,
      },
      {
        path: "chat/:id/settings",
        Component: ChatSettingsPage,
      },
      {
        path: "search",
        Component: SearchPage,
      },
      {
        path: "search/results",
        Component: SearchResultsPage,
      },
      {
        path: "me",
        Component: MePage,
      },
      {
        path: "wallet",
        Component: WalletPage,
      },
    ],
  },
]);