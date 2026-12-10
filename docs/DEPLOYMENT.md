# Deployment (after it works locally)

Free tiers change often, so check each provider's current pricing.

1. **PostgreSQL**: create a hosted database (Neon, Supabase, Render, Railway). Copy its host, port, name, user, password.
2. **Backend**: deploy `backend/` to Render/Railway/Fly (build `mvn clean package -DskipTests`, run `java -jar target/taskflow-backend-1.0.0.jar`).
   Set environment variables: `DB_HOST DB_PORT DB_NAME DB_USERNAME DB_PASSWORD JWT_SECRET CORS_ALLOWED_ORIGINS` (your frontend URL, no trailing slash). Hosted databases may require adding `?sslmode=require` to the JDBC URL in `application.properties`.
3. **Frontend**: deploy `frontend/` to Netlify/Vercel (build `npm run build`, output `dist`). Set `VITE_API_BASE_URL=https://<your-backend>/api`.
   Add a redirect so all paths serve `index.html` (React Router needs it).
4. Use a new, long random `JWT_SECRET` in production. Never commit `.env`.
