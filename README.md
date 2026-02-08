💬 Real-Time Chat Application
A real-time chat application built with Node.js, Socket.io, and MongoDB. This app supports multiple rooms, custom usernames, and persistent data storage.

🚀 Features
Real-time Messaging: Instant communication using WebSockets.

Room Logic: Users can join specific rooms (e.g., "Gaming", "Coding").

Auto-Creation: MongoDB creates the Chats database automatically upon the first message.

Clean UI: Simple, responsive frontend.

🛠️ Prerequisites
Before you begin, ensure you have the following installed:

Node.js (v14 or higher)

MongoDB Community Server (Running locally on port 27017)

MongoDB Compass (Optional, for viewing data)

📦 Installation & Setup
Clone the repository

Bash
git clone https://github.com/Tiwari18Ayush/ChatApp-BAckend.git
cd ChatApp-BAckend
Install dependencies

Bash
npm install
Configure Environment Variables Create a .env file in the root directory and add the following:

Code snippet
PORT=4000
MONGO_URL=mongodb://localhost:27017/Chats
Start the server

Bash
node index.js
Open the App Navigate to http://localhost:4000 in your web browser.

📂 Project Structure
Plaintext
├── config/
│   ├── db-config.js      # MongoDB connection logic
│   └── server-config.js  # Port configurations
├── public/
│   ├── index.html        # Frontend UI
│   ├── script.js         # Socket.io client logic
│   └── style.css         # Styling
├── .env                  # Environment secrets (Ignored by Git)
├── index.js              # Entry point & Socket.io server logic
└── package.json          # Dependencies & scripts
🤝 Contributing
Fork the Project

Create your Feature Branch (git checkout -b feature/NewFeature)

Commit your Changes (git commit -m 'Add some NewFeature')

Push to the Branch (git push origin feature/NewFeature)

Open a Pull Request
