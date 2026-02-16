export type Bootstrap = {
  user: {
    phone_number: string;
    citizenid: string;
    server_id: number;
    settings?: Record<string, any>;
  };
  config?: Record<string, any>;
  conversations?: any[];
  unread_notifications?: any[];
  isAdmin?: boolean;
};

export type UiInbound =
  | { action: "open"; data: Bootstrap }
  | { action: "close" }
  | { action: "notify"; data: any }
  | { action: "messageNew"; data: any }
  | { action: "callIncoming"; data: any }
  | { action: "callOutgoing"; data: any }
  | { action: "callActive"; data: any }
  | { action: "callEnded"; data: any }
  | { action: string; data?: any };
