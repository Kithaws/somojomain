# Somojo Backend

A simple Node.js + Express server with MongoDB meant to serve APIs for the Somojo frontend.

## Setup

1. **Install dependencies**
```bash
cd backend
npm install
```

2. **Create environment file**
```bash
cp .env.example .env
# then edit .env and set MONGO_URI to your MongoDB connection string
```

3. **Run the server**
```bash
npm run dev   # uses nodemon for live reload
# or
npm start
```

By default the server runs on port 5000 and allows requests from `http://localhost:5173` (where the Vite frontend lives).

### Example endpoint

```
GET /api/hello
```

returns:
```json
{ "message": "Hello from backend!" }
```


## Extending the backend

- Add Mongoose models in `models/` and routes/controllers in `routes/`.
- The frontend can call `/api/...` endpoints; consider using `axios` or `fetch` in React components.
- In development, you can configure a proxy in `vite.config.js` to forward `/api` requests to the backend (see frontend README for details).
