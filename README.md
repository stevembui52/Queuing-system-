#🎟 Real-Time Queue System (Node.js Only)

A simple real-world queue & ticket management system built using pure Node.js (no Express), implementing Server-Sent Events (SSE) for real-time updates.

This project simulates how small businesses like clinics, cyber cafés, banks, or service desks manage queues digitally.

##🚀 Features

Take tickets via a web interface

Serve customers sequentially (admin panel)

Real-time updates using SSE

File-based persistence using JSON

Built with Node.js core modules only

No frameworks (no Express)

##🧠 What I Learned

This project helped me practice:

HTTP servers using Node.js core

Manual routing

Server-Sent Events (SSE)

File-based state management

Handling multiple clients in real time

Clean separation of logic (routes, utils, SSE)

Low-level backend engineering concepts

1️⃣ ##Clone the repo
git clone https://github.com/your-username/queue-system.git
cd queue-system

2️⃣ ##Install Node.js

Make sure Node.js v18+ is installed:

node -v

3️⃣ ##Start the server
node server.js


You should see:

Server is listening on port 3000

4️⃣ ##Open in browser

##Customer view:
👉 http://localhost:3000

##Admin panel:
👉 http://localhost:3000/admin.html

###🔌 API Endpoints
Method	Endpoint	Description
POST	/api/ticket	Generate a new ticket
POST	/api/next	Serve next customer
GET	/api/stream	Real-time SSE updates
📡 Real-Time Updates

This project uses Server-Sent Events (SSE) instead of polling or WebSockets to push updates instantly from the server to all connected clients.

##🛠 Tech Stack

Node.js (no frameworks)

HTML, CSS, JavaScript

JSON file as data store

SSE for real-time communication

###📌 Why No Express?

The goal was to:

Understand Node.js deeply

Learn manual routing

Control request/response lifecycle

Build real backend fundamentals

##📈 Possible Improvements

Replace JSON file with a real database

Authentication for admin panel

Queue reset feature

Queue limits

Ticket timestamps

UI improvements

👨‍💻 Author

<<<<<<< HEAD
Stephen Mbui
=======
Stephen Mwangi
>>>>>>> cc3cfc64c4c5ec00db6eb63709528ded10cf2521
Backend Developer | Node.js Enthusiast

##📜 License

This project is open-source and free to use for learning and educational purposes.
