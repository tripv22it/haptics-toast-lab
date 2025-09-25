import React, { useState } from "react";
import { Haptics, ImpactStyle, NotificationType } from "@capacitor/haptics";
import { Toast } from "@capacitor/toast";

function App() {
  const [name, setName] = useState("");

  // ======= Toast cross-platform =======
  const showToast = async (message) => {
    // Nếu chạy trên web, dùng alert
    if (!navigator.userAgent.includes("Android") && !navigator.userAgent.includes("iPhone")) {
      alert(message);
      return;
    }

    // Android/iOS
    try {
      await Toast.show({
        text: message,
        position: "bottom",
        duration: "short",
      });
    } catch (e) {
      // fallback web
      alert(message);
    }
  };

  // ======= Haptics cross-platform =======
  const triggerHaptic = async (type) => {
    // Web fallback
    if (!navigator.userAgent.includes("Android") && !navigator.userAgent.includes("iPhone")) {
      alert(`Haptics: ${type}`);
      return;
    }

    try {
      switch (type) {
        case "impact":
          await Haptics.impact({ style: ImpactStyle.Medium });
          break;
        case "selection":
          await Haptics.selectionStart();
          break;
        case "notification":
          await Haptics.notification({ type: NotificationType.WARNING });
          break;
        case "success":
          await Haptics.notification({ type: NotificationType.SUCCESS });
          break;
        case "error":
          await Haptics.notification({ type: NotificationType.ERROR });
          break;
        case "heavy":
          await Haptics.impact({ style: ImpactStyle.Heavy });
          break;
        default:
          break;
      }
    } catch (e) {
      console.log("Haptics not supported", e);
    }
  };

  // ======= Event handlers =======
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      await triggerHaptic("error");
      showToast("⚠️ Vui lòng nhập tên");
    } else {
      await triggerHaptic("success");
      showToast(`✅ Xin chào, ${name}!`);
    }
  };

  const handleDelete = async () => {
    await triggerHaptic("heavy");
    setName("");
    showToast("🗑️ Dữ liệu đã bị xóa");
  };

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>Haptics & Toast UX Lab</h1>

      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Nhập tên..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: 8, marginRight: 10 }}
        />
        <button type="submit">Submit</button>
      </form>

      <button onClick={handleDelete} style={{ marginBottom: 20 }}>
        Xóa dữ liệu
      </button>

      <h2>Thử các loại Haptics</h2>
      <div style={{ display: "flex", gap: 10 }}>
        <button onClick={() => triggerHaptic("impact")}>Impact</button>
        <button onClick={() => triggerHaptic("selection")}>Selection</button>
        <button onClick={() => triggerHaptic("notification")}>Notification</button>
      </div>
    </div>
  );
}

export default App;
