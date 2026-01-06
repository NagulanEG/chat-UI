import { useState } from "react";
import  Homelander  from "../src/assets/homelander.jpg";
import  butcher  from "../src/assets/butcher.jpg";
import  starlight  from "../src/assets/starlight.jpg";
import  soldierboy  from "../src/assets/soldier boy.jpg";

const chats = [
  {
    id: 1,
    name: "Homelander",
    status: "Online",
    avatar : Homelander,
    messages: [
      { text: "You looking up to me?", type: "received" },
      { text: "Relax, just checking in.", type: "sent" },
    ],
  },
  {
    id: 2,
    name: "Butcher",
    status: "Last seen recently",
    avatar: butcher,
    messages: [
      { text: "Oi. We got work to do.", type: "received" },
      { text: "I'm listening.", type: "sent" },
    ],
  },
  {
    id: 3,
    name: "Starlight",
    status: "Online",
    avatar:starlight,
    messages: [
      { text: "Can we trust him?", type: "received" },
      { text: "Not completely.", type: "sent" },
    ],
  },
  {
    id: 4,
    name: "Soldier Boy",
    status: "Offline",
    avatar:soldierboy,
    messages: [
      { text: "Back in my day...", type: "received" },
    ],
  },
];

export default function App() {
  const [activeChat, setActiveChat] = useState(chats[0]);

  return (
    <div className="h-screen w-screen flex bg-[#0f172a] text-slate-100">  

      {/* Sidebar */}
      <aside className="w-1/3 bg-[#020617] border-r border-slate-800 flex flex-col">
        <div className="p-4 text-xl font-bold text-red-500 tracking-wide">
          THE BOYS
        </div>

        <div className="flex-1 overflow-y-auto">
          {chats.map((chat) => (
            <div
              key={chat.id}
              onClick={() => setActiveChat(chat)}
              className={`flex items-center gap-3 p-4 cursor-pointer border-b border-slate-800
              ${
                activeChat.id === chat.id
                  ? "bg-red-500/10"
                  : "hover:bg-slate-900"
              }`}
            >
              <img
                src={chat.avatar}
                alt={chat.name}
                className="w-11 h-11 rounded-full object-cover"
              />
              <div>
                <p className="font-semibold">{chat.name}</p>
                <p className="text-xs text-slate-400">{chat.status}</p>
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Chat Window */}
      <section className="w-2/3 flex flex-col">

        {/* Header */}
        <div className="flex items-center gap-3 p-4 bg-[#020617] border-b border-slate-800">
          <img
            src={activeChat.avatar}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <p className="font-semibold">{activeChat.name}</p>
            <p className="text-xs text-emerald-400">{activeChat.status}</p>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-[#0f172a]">
          {activeChat.messages.map((msg, index) => (
            <Message key={index} text={msg.text} type={msg.type} />
          ))}
        </div>

        {/* Input */}
        <div className="p-4 bg-[#020617] border-t border-slate-800 flex gap-3">
          <input
            type="text"
            placeholder="Type a message..."
            className="flex-1 bg-slate-900 px-4 py-3 rounded-full border border-slate-700 focus:outline-none focus:ring-2 focus:ring-red-500"
          />
          <button className="bg-red-500 hover:bg-red-600 px-6 py-3 rounded-full font-semibold">
            Send
          </button>
        </div>
      </section>
    </div>
  );
}

function Message({ text, type }) {
  return (
    <div className={`flex ${type === "sent" ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-md px-4 py-3 rounded-xl text-sm ${
          type === "sent"
            ? "bg-red-500 text-white rounded-br-none"
            : "bg-slate-800 text-slate-100 rounded-bl-none"
        }`}
      >
        {text}
      </div>
    </div>
  );
}
