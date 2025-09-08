import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const KeyboardShortcuts = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      console.log(`Key pressed: ${event.key}, Alt: ${event.altKey}`);

      if (event.altKey) {
        switch (event.key) {
          case "1":
            navigate("/");
            break;
          case "2":
            navigate("/dashboard");
            break;
          case "3":
            navigate("/settings");
            break;
          case "8":
            
            break;
          case "9":
            navigate("/profile");
            break;
          case "0":
            navigate("/logout");
            break;
          default:
            break;
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [navigate]);

  return null;
};

export default KeyboardShortcuts;
