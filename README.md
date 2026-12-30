# AutoSerwis – system rezerwacji wizyt w warsztacie

Stack: React + TypeScript (Vite), Node.js + Express, PostgreSQL (Prisma), JWT, REST.

## Uruchomienie klienta (działa od razu, na danych testowych)
    cd client
    npm install
    npm run dev          # http://localhost:5173

## Uruchomienie serwera
    cd server
    npm install
    cp .env.example .env # uzupełnij DATABASE_URL i JWT_SECRET
    npx prisma migrate dev --name init
    npm run dev          # http://localhost:4000/api/health
