# BookMyShow Capstone — Fullstack (React + Express + MongoDB)

## Stack
- Frontend: React (CRA) on port **3000**
- Backend: Express on port **8080**
- Database: MongoDB (local by default)

## Endpoints (as per spec)
- **POST** `/api/booking` → body `{ movie, seats, slot }` → returns `200` on success
- **GET** `/api/booking` → returns last booking or `{ message: "no previous booking found" }`

## Run locally
### 1) Backend
```bash
cd server
npm install
npm start
```
If MongoDB is not running locally, install/start it or set `MONGO_URI` in `server/.env` to your MongoDB Atlas URI.

### 2) Frontend
```bash
cd client
npm install
npm start
```
The app opens at http://localhost:3000

## Notes
- All frontend fetches are proxied to `http://localhost:8080` (see `client/package.json`).
- LocalStorage keys: `movie`, `slot`, `seats`.
- On successful booking, the UI updates Last Booking **without** an extra GET, per spec.
