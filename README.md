# 🌐 Virtual Spaces
### Real-Time 3D Social Room Experience

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-4-646CFF?logo=vite)
![Three.js](https://img.shields.io/badge/3D-Three.js-000000?logo=three.js)
![Socket.io](https://img.shields.io/badge/Realtime-Socket.io-010101?logo=socket.io)
![Node.js](https://img.shields.io/badge/Backend-Node.js-339933?logo=node.js)
![Status](https://img.shields.io/badge/Status-Live-brightgreen)

A browser-based 3D virtual environment where multiple users can join the same room, see each other in real-time, chat, dance, and build custom rooms with furniture. Designed as a lightweight multiplayer social platform and room-building prototype with a strong focus on real-time interaction and 3D spatial experience.

---

### 🌐 Live Demo

**https://virtual-spaces.vercel.app/**

<p align="center">
  <video src="https://github.com/user-attachments/assets/REPLACE_WITH_YOUR_LINK_FROM_ISSUE_1" width="100%" autoplay loop muted controls playsinline></video>
</p>

> Your video file: `VirtualSpacesDemo_small.mp4` uploaded in Issue #1
> Temporary preview link: https://private-user-images.githubusercontent.com/132119511/643110494-462cc0c1-7a93-4496-890a-3ea21a03f06f.mp4

---

### 🏗 System Architecture

```mermaid
flowchart LR

%% -------------------- USERS --------------------
Users([👥 Users])

%% -------------------- CLIENT --------------------
subgraph V["▲ Vercel / Client"]
direction TB
  subgraph Next["React + Vite App"]
    direction LR
    subgraph Frontend["🎨 3D Frontend"]
      direction TB
      R3F["⚛ React Three Fiber"]
      Three["🌌 Three.js / Drei"]
    end
    subgraph UI["🖥 UI Layer"]
      Jotai["📦 Jotai State"]
      Motion["🎬 Framer Motion"]
    end
    Frontend --> UI
  end
end

%% -------------------- SERVER --------------------
subgraph Server["🟢 Node.js Server"]
  Socket["🔌 Socket.IO"]
  Rooms["🏠 Room Manager"]
  Path["🧭 Pathfinding"]
  Socket --> Rooms
  Socket --> Path
end

%% -------------------- SERVICES --------------------
Avatars["👤 Ready Player Me<br/>Avatar Creator"]
Persist["💾 JSON Persistence<br/>Room Layouts"]

%% -------------------- CONNECTIONS --------------------
Users -->|HTTPS| Frontend
Frontend <-->|WebSockets<br/>Movement, Chat, Items| Socket
Frontend -->|Fetch Avatars| Avatars
Rooms -->|Save / Load| Persist

%% -------------------- COLORS --------------------
style V fill:#111827,stroke:#000,stroke-width:4px,color:#ffffff
style Next fill:#ffffff,stroke:#64748b,stroke-width:2px
style Frontend fill:#dbeafe,stroke:#2563eb,stroke-width:3px
style UI fill:#fef3c7,stroke:#f59e0b,stroke-width:3px
style Server fill:#dcfce7,stroke:#16a34a,stroke-width:3px
style Avatars fill:#ede9fe,stroke:#7c3aed,stroke-width:3px
style Persist fill:#ffedd5,stroke:#f97316,stroke-width:3px
style Users fill:#ecfccb,stroke:#65a30d,stroke-width:2px

linkStyle 0 stroke:#2563eb,stroke-width:2px
linkStyle 1 stroke:#16a34a,stroke-width:2px
linkStyle 2 stroke:#7c3aed,stroke-width:2px
linkStyle 3 stroke:#f97316,stroke-width:2px
```
The application is built with **React 18 + Vite** and deployed on **Vercel**. Real-time multiplayer synchronization is powered by **Socket.IO** running on a **Node.js** server, using **Three.js + React Three Fiber** for 3D rendering and **Ready Player Me** for custom avatars. Room layouts are persisted in **JSON** with grid-based collision and pathfinding.

---

### ✨ Key Highlights

- 👥 Real-time multiplayer with live avatar synchronization
- 🧭 3D navigation with custom map & pathfinding
- 💬 In-room chat and social interactions
- 🕺 Dance animations and emotes
- 🏠 Build mode - place, rotate, and arrange furniture
- 🔐 Password-protected room editing
- 🎨 Custom avatars via Ready Player Me
- 🧱 Persistent room layouts with JSON storage
- ⚡ Powered by React, Three.js, Socket.IO, and Node.js

---

### 🛠 Technology Stack

| Category | Technology |
|----------|------------|
| Frontend | React 18 |
| Build Tool | Vite |
| Language | TypeScript |
| 3D Rendering | Three.js |
| React 3D Layer | React Three Fiber |
| UI Extras | Drei, Framer Motion |
| State Management | Jotai |
| Realtime | Socket.IO |
| Server Runtime | Node.js |
| Pathfinding | pathfinding |
| Avatar System | Ready Player Me |
| Persistence | JSON-based room data |
| Deployment | Vercel / Render |

---

### 📂 Repository Structure

```text
.
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── lobby/
│   │   │   ├── room/
│   │   │   └── avatar/
│   │   ├── hooks/
│   │   ├── store/
│   │   └── utils/
│   └── public/
├── server/
│   ├── src/
│   │   ├── sockets/
│   │   ├── rooms/
│   │   └── data/
│   └── rooms.json
├── package.json
└── README.md
```

### 💻 Modules

#### 🌐 Frontend Experience

**Description**  
Built with React and Vite, renders the full 3D environment using React Three Fiber. Includes lobby, room scene, avatars, lighting, and in-game UI with Framer Motion.

**Tech Stack**  
*React • Vite • Three.js • React Three Fiber • Drei*

---

#### 🔄 Real-Time Multiplayer Layer

**Description**  
Socket.IO backend tracks connected users, room membership, movement updates, chat messages, and room-wide events. All clients receive state changes in real-time.

**Tech Stack**  
*Socket.IO • Node.js • Jotai*

---

#### 🏠 Room System

**Description**  
Rooms defined with metadata like name, password, and item layout. Items placed on a grid with collision detection, rotation support, and persistence in JSON files.

**Tech Stack**  
*Node.js • pathfinding • JSON Persistence*

---

#### 👤 Avatar and Social Interactions

**Description**  
Users choose avatar via Ready Player Me, move around the map, chat, and perform actions like dancing while staying synchronized with other clients.

**Tech Stack**  
*Ready Player Me • Socket.IO • Three.js*

---

## 📦 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Nravitejareddy/VirtualSpaces.git
cd VirtualSpaces
```

### 2. Install Frontend Dependencies

```bash
cd client
npm install
```

### 3. Install Backend Dependencies

```bash
cd ../server
npm install
```

### 4. Configure Environment Variables

#### Frontend

Create a `.env` file inside the `client/` directory:

```env
VITE_SOCKET_URL=http://localhost:3000
```

#### Backend

Create a `.env` file inside the `server/` directory:

```env
PORT=3000
```

### 5. Start the Development Servers

#### Start the Backend

```bash
cd server
npm run dev
```

#### Start the Frontend

Open a new terminal:

```bash
cd client
npm run dev
```

### 6. Open the Application

Visit:

```text
http://localhost:5173
```

---

## 👨‍💻 Author

**Ravi Teja Reddy N**

- 🐙 GitHub: https://github.com/Nravitejareddy

---

## ⭐ Project Status

> ✅ **Live and actively maintained** — Virtual Spaces is a functional multiplayer 3D room experience prototype demonstrating real-time synchronization, avatar interaction, and collaborative environment building.

> **Virtual Spaces** — *Build, explore, and hang out together in a shared 3D space.*

