# RideGo - Uber‑style Ride Booking System

## Overview
RideGo is a full‑stack, production‑ready ride‑booking application that mimics the core experience of Uber. It features:
- Secure **JWT authentication** with Spring Security.
- **Dynamic pricing** based on real distance (OSRM) and surge multipliers.
- **Nearest‑driver matching** using the Haversine formula.
- Real‑time driver location updates via **WebSocket (STOMP)**.
- A modern, glass‑morphism UI built with **React**, **Tailwind CSS**, and **Lucide icons**.
- **MySQL** persistence (compatible with MySQL Workbench) and an automatic **DatabaseSeeder** that populates dummy drivers on first start.

## Tech Stack
| Layer | Technology |
|-------|------------|
| Frontend | React 19, Tailwind CSS, Lucide‑react, Leaflet, Axios |
| Backend | Spring Boot 4.0.5, Spring Security, JWT (jjwt), JPA/Hibernate |
| Database | MySQL (ride_db) |
| Routing / Geocoding | OSRM public API, Nominatim (OpenStreetMap) |
| Real‑time | WebSocket (STOMP) with SockJS |

## Prerequisites
- **Java 21** (or compatible JDK) 
- **Node.js 20+** and **npm**
- **MySQL** server running locally (default `jdbc:mysql://localhost:3306/ride_db`)
- (Optional) **MySQL Workbench** for DB inspection

## Setup
### 1. Clone the repository
```bash
git clone https://github.com/yourusername/ride-go.git
cd ride-go
```
### 2. Backend configuration
1. Create a MySQL database named `ride_db`:
```sql
CREATE DATABASE ride_db;
```
2. Update `src/main/resources/application.properties` if your MySQL credentials differ:
```
spring.datasource.url=jdbc:mysql://localhost:3306/ride_db
spring.datasource.username=YOUR_USERNAME
spring.datasource.password=YOUR_PASSWORD
spring.jpa.hibernate.ddl-auto=update
```
3. Build and run the Spring Boot backend:
```bash
./mvnw clean install
./mvnw spring-boot:run
```
   The console will show `DatabaseSeeder: Inserted 3 dummy drivers.` on first launch.

### 3. Frontend configuration
1. Install dependencies:
```bash
cd frontend
npm install
```
2. (Optional) Create a `.env` file to override the API URL (default `http://localhost:8080`):
```
REACT_APP_API_URL=http://localhost:8080
```
3. Start the React dev server:
```bash
npm start
```
   The app will be available at `http://localhost:3000`.

## Usage
1. **Register / Login** – the UI now uses JWT; the token is stored in context.
2. **Book a ride** – enter a drop‑off location, the app will:
   - Geocode both points via Nominatim.
   - Call OSRM for distance & duration.
   - Compute fare (`₹50 + ₹15 per km`).
   - Request a ride from the backend, which matches the nearest available driver.
3. **Driver details** – after matching, the driver card displays the actual driver fetched from the database (name, rating, vehicle, plate).
4. **Real‑time tracking** – the driver marker (`🚗`) moves on the map via WebSocket updates.

## API Endpoints
| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/api/auth/register` | Register a new user |
| `POST` | `/api/auth/login` | Login and receive JWT |
| `POST` | `/api/ride/request` | Create a ride request (requires JWT) |
| `PUT` | `/api/ride/complete/{id}` | Mark ride as completed |
| `GET` | `/api/ride/history/{userId}` | Get ride history for a user |
| `GET` | `/api/driver/{id}` | Fetch driver details (used by frontend) |
| `POST` | `/api/driver/add` | Add a driver (admin use) |

All endpoints are CORS‑enabled for `http://localhost:3000`.

## Project Structure
```
ride-booking-system/
├─ backend/                # Spring Boot source
│   ├─ src/main/java/com/ridebooking/backend/
│   │   ├─ controller/      # REST controllers (Auth, Ride, Driver)
│   │   ├─ entity/          # JPA entities (User, Driver, Ride)
│   │   ├─ repository/      # Spring Data repositories
│   │   ├─ service/         # Business logic (RideService, PricingService)
│   │   ├─ config/          # Security & WebSocket config
│   │   └─ DatabaseSeeder.java
│   └─ src/main/resources/ # application.properties
├─ frontend/               # React app
│   ├─ src/components/     # MapUI, BookingPanel, etc.
│   ├─ src/pages/          # Dashboard, Login, History
│   ├─ src/context/        # AuthContext
│   └─ tailwind.config.js
└─ pom.xml                 # Maven build file
```

## Testing
- **Backend**: Run `./mvnw test` (JUnit tests can be added under `src/test/java`).
- **Frontend**: Use the React testing library or simply interact with the UI in the browser.

## License
This project is open‑source and available under the MIT License.

---
*Happy coding! 🚗✨*
