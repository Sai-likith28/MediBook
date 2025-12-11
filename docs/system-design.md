# MediBook System Design

## 1. System Architecture

MediBook follows a classic **Client-Server Architecture**:

-   **Frontend**: React (Vite) Single Page Application (SPA).
    -   Host: Served statically (e.g., Vercel/Netlify/Nginx).
    -   Communication: REST API calls to Backend.
-   **Backend**: Node.js / Express REST API.
    -   Host: Cloud Node.js runtime (e.g., Render/Heroku/AWS EC2).
    -   Database: MongoDB (Atlas).

```mermaid
graph TD
    Client[React Frontend] <-->|REST API| Server[Express Backend]
    Server <-->|Mongoose| DB[(MongoDB)]
```

## 2. Database Design

### Models
1.  **Doctor**: Profile, Specialization, Availability status.
2.  **Patient**: Auth details, Phone number.
3.  **Slot**:
    -   `doctorId` (Ref)
    -   `date` (Date object)
    -   `time` (String "HH:mm")
    -   `isBooked` (Boolean)
    -   **Index**: Compound unique index on `{ doctorId: 1, date: 1, time: 1 }` prevents duplicate slots.
4.  **Booking**:
    -   `slotId` (One-to-One strict)
    -   `patientId` (Ref)
    -   `status` (Enum: PENDING, CONFIRMED, FAILED)
    -   `createdAt` (TTL Index candidate)

## 3. Concurrency Strategy

To prevent double-booking (Race Conditions):
1.  **Optimistic Locking**: Frontend shows available slots.
2.  **Database Constraint**:
    -   When booking, we check `Slot.isBooked`.
    -   If not booked, we set `isBooked = true` immediately or creating a `Booking` record that has a unique constraint on `slotId`.
    -   (Current Implementation): We rely on transactional integrity or atomic updates.
3.  **Expiry Service**:
    -   Cron job (every 1 min) checks `PENDING` bookings older than 2 minutes.
    -   If found, marks `Booking` as `FAILED` and releases `Slot.isBooked = false`.

## 4. Scalability Considerations

-   **Stateless Backend**: JWT authentication allows horizontal scaling.
-   **Database**: MongoDB Atlas handles read/write sealing.
-   **Frontend**: Static asset delivery via CDN.
