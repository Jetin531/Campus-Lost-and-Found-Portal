# Campus Lost & Found Portal

A full-stack campus lost and found application built with HTML, CSS, JavaScript, Node.js, Express and MongoDB.

## Features
- Student registration and login
- Report lost and found items
- Search by item name and location; filter by category and type; sort by date
- Student dashboard for reports and claims
- Claim submission and admin approval/rejection
- Admin dashboard with item statistics, item status management and item deletion
- Royal Classic navy, gold and cream interface

## Requirements
- Node.js and npm
- MongoDB Community Server running locally

## Run locally
1. Open a terminal in the project root.
2. Install dependencies if needed: `npm install`
3. Start MongoDB.
4. Start the backend: `node backend/server.js`
5. Open `frontend/index.html` with VS Code Live Server.
6. Backend API runs at `http://localhost:5000`.

## Important
The database connection currently uses the local MongoDB database `campus_lost_found`. For cloud deployment, configure a MongoDB Atlas connection string and a strong `JWT_SECRET` using environment variables. Do not upload real passwords or secret keys to GitHub.

## Main folders
- `backend/` - Express server, routes, models and authentication middleware
- `frontend/` - HTML pages, CSS and browser JavaScript
