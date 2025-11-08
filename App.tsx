import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import LoadingScreen from "./components/LoadingScreen";
import AuthScreen from "./components/AuthScreen";
import MainLayout from "./components/MainLayout";
import HomeScreen from "./components/HomeScreen";
import PathScreen from "./components/PathScreen";
import AddaScreen from "./components/AddaScreen";
import ConnectScreen from "./components/ConnectScreen";
import UserProfile from "./components/UserProfile";
import ChitraChatbot from "./components/ChitraChatbot";
import CreateContentModal from "./components/CreateContentModal";
import NotificationsScreen from "./components/NotificationsScreen";

type AppState = "loading" | "auth" | "main";
type MainTab = "home" | "path" | "adda" | "connect";

export default function App() {
  const [appState, setAppState] = useState<AppState>("loading");
  const [currentTab, setCurrentTab] = useState<MainTab>("home");
  const [showProfile, setShowProfile] = useState(false);
  const [showChatbot, setShowChatbot] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showNotifications, setShowNotifications] =
    useState(false);

  useEffect(() => {
    // Simulate loading screen with international standard duration
    const timer = setTimeout(() => {
      setAppState("auth");
    }, 3500); // Longer, more natural loading time
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = () => {
    setAppState("main");
  };

  if (appState === "loading") {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key="loading"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <LoadingScreen />
        </motion.div>
      </AnimatePresence>
    );
  }

  if (appState === "auth") {
    return (
      <motion.div
        key="auth"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <AuthScreen onLogin={handleLogin} />
      </motion.div>
    );
  }

  if (showProfile) {
    return (
      <motion.div
        key="profile"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{
          type: "spring",
          damping: 25,
          stiffness: 300,
        }}
      >
        <UserProfile onBack={() => setShowProfile(false)} />
      </motion.div>
    );
  }

  if (showNotifications) {
    return (
      <motion.div
        key="notifications"
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{
          type: "spring",
          damping: 25,
          stiffness: 300,
        }}
      >
        <NotificationsScreen
          onBack={() => setShowNotifications(false)}
        />
      </motion.div>
    );
  }

  return (
    <motion.div
      key="main"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <MainLayout
        currentTab={currentTab}
        onTabChange={(tab) => setCurrentTab(tab as MainTab)}
        onProfileClick={() => setShowProfile(true)}
        onChatbotClick={() => setShowChatbot(true)}
        onCalendarClick={() => setShowCalendar(true)}
        onCreateClick={() => setShowCreateModal(true)}
        onNotificationsClick={() => setShowNotifications(true)}
        showCalendarButton={currentTab === "adda"}
      >
        {currentTab === "home" && <HomeScreen />}
        {currentTab === "path" && <PathScreen />}
        {currentTab === "adda" && (
          <AddaScreen
            showCalendar={showCalendar}
            onCalendarClose={() => setShowCalendar(false)}
          />
        )}
        {currentTab === "connect" && <ConnectScreen />}
      </MainLayout>

      <AnimatePresence>
        {showChatbot && (
          <ChitraChatbot
            onClose={() => setShowChatbot(false)}
          />
        )}
      </AnimatePresence>

      <CreateContentModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
      />
    </motion.div>
  );
}