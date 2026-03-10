import { RouterProvider } from "react-router";
import { router } from "./routes";
import { LanguageProvider } from "./context/LanguageContext";
import { ChatProvider } from "./context/ChatContext";

function App() {
  return (
    <LanguageProvider>
      <ChatProvider>
        <RouterProvider router={router} />
      </ChatProvider>
    </LanguageProvider>
  );
}

export default App;
