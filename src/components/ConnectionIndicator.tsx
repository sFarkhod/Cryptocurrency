import { Tag } from "antd";
import { WifiOutlined, DisconnectOutlined } from "@ant-design/icons";
import { useConnectionStatus } from "../hooks/useConnectionStatus";

export function ConnectionIndicator() {
  const isOnline = useConnectionStatus();

  return (
    <Tag
      style={{
        background: "transparent",
        border: `1px solid ${isOnline ? "#52c41a" : "#ff4d4f"}`,
        color: isOnline ? "#52c41a" : "#ff4d4f",
        borderRadius: "20px",
        padding: "2px 12px",
        fontWeight: 500,
      }}
      icon={isOnline ? <WifiOutlined /> : <DisconnectOutlined />}
    >
      {isOnline ? "Online" : "Offline"}
    </Tag>
  );
}
