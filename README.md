# YouTube Clone (MERN Stack)

This is a full-stack web application that replicates the core functionality of YouTube.  
It was built as part of my Full Stack Development capstone project using the MERN stack (MongoDB, Express, React, Node.js).

The goal of this project is to demonstrate end-to-end development skills: designing REST APIs, managing authentication, building a responsive frontend, and connecting everything into a working product.

---

## Features

**User Accounts**
- Secure registration and login with JWT authentication
- Ability to create and manage personal channels

**Video Management**
- Upload videos with thumbnail and description
- Edit or delete uploaded videos
- Track views and engagement

**Video Player**
- Dedicated video playback page
- Like and dislike functionality
- Comment section with add and view capabilities
- Display of video metadata (title, views, upload date, channel information)

**Channels and Subscriptions**
- Create and customize a channel
- Subscribe or unsubscribe to other channels
- Display subscriber counts

**Search and Discovery**
- Search videos by title
- Filter videos by category
- Home page video grid with thumbnails, titles, and views

**UI/UX**
- Layout inspired by YouTube with navbar, sidebar, and main content
- Responsive design for desktop and mobile

---

## Technology Stack

**Frontend**
- React (Vite as build tool)
- React Router for navigation
- Axios for API requests
- CSS modules for styling

**Backend**
- Node.js and Express for the API
- MongoDB with Mongoose for data storage
- JWT for authentication
- Multer for handling video and thumbnail uploads

---

## Project Structure
FSD FINAL PROJECT
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├──utils/
│   ├── index.js
│   └── package.json
├── frontend/
│   ├── src/
│   ├── public/
│   ├── styles/
│   ├──.env
│   ├──.gitignore
│   ├──index.html
│   ├── Vite config, package.json
│   └── README.md (optional)
└── README.md  <— main documentation

run in the Back end 
npm run dev
run in the front end
cd..
cd FrontEnd
npm install
npm run dev