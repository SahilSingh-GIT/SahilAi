# CampusHop

## Overview
CampusHop is a campus-focused ride coordination and travel-partner discovery platform with the tagline "Share the ride. Split the fare." It addresses a common student problem: finding other verified students travelling toward the same destination at roughly the same time without relying on buried WhatsApp messages.

CampusHop is not a taxi operator or cab-booking clone. Its purpose is to match compatible student travel plans, form ride-sharing pools and provide tools for coordination. Sahil implemented the product end-to-end using documentation and iterative development.

## Core Product Flow
Verified student account → create a trip → discover ranked compatible trips → send/accept join request → form a pool → coordinate in real time → split fare/perform UPI handoff → complete the trip.

## Technical Stack
Frontend: React 19, Tailwind CSS, Vite and a modular services/component architecture.
Backend: Node.js, Express.js modular monolith.
Database: Neon PostgreSQL with Prisma ORM.
Maps: Leaflet-based map UI, live geocoding/autocomplete and OSRM routing.
Authentication: JWT sessions using HTTP-only cookies, bcryptjs password hashing and email verification flows.
Real-time communication: Socket.IO for pool chat.

## Major Features
- Student registration, login and logout.
- Real email validation and real email OTP/verification flow.
- User profiles and verified-student state.
- Location autocomplete/geocoding with caching.
- Route visualization and OSRM road routing.
- Trip creation, search, cancellation and lifecycle handling.
- Flexible departure windows and seat/capacity information.
- Deterministic matching engine producing compatibility scores from 0–100% with explanations such as PERFECT, GREAT, GOOD and POSSIBLE.
- Join-request lifecycle.
- Ride-sharing pools and membership management.
- Concurrency-safe capacity handling.
- Real-time pool chat using Socket.IO.
- Fare splitting and coordinator-managed ride details.
- UPI deep-link handoff for payment coordination; CampusHop does not pretend to verify bank payment settlement.
- Notifications.
- User block/report safety features.
- Authorization and security controls.

## Matching Engine
The matching system is deliberately deterministic rather than ML-based. Compatibility considers spatial and temporal factors such as origin, destination, travel date, departure time/flexibility, capacity and trip status. The resulting score is explainable to users and interviewers.

This decision avoids introducing machine learning where a transparent scoring algorithm solves the actual problem better.

## Concurrency Challenge
One of the strongest engineering problems in CampusHop is preventing two users from simultaneously claiming the final available seat.

Join-request acceptance uses an interactive database transaction with PostgreSQL row-level locking (`SELECT ... FOR UPDATE`). The relevant pool is locked while capacity is checked and membership is updated. When the final seat is taken, the pool/trip state is updated and remaining pending requests can be rejected. This prevents overbooking under concurrent requests.

## Data Integrity and Security
Trip creation can atomically create the trip, its pool and the creator's membership in one Prisma transaction. Unique constraints prevent duplicate pool membership and duplicate requests for the same requester/trip pair. Authorization checks protect resources from IDOR-style access.

Safety is reinforced through verified student identity, request/accept workflows, gender eligibility rules, blocking/reporting and controlled exposure of information.

## Engineering Challenges
- Normalizing real-world location input and routing failures.
- Designing an explainable spatial/temporal matching algorithm.
- Preventing race conditions when accepting the final seat.
- Keeping pool, trip and request states consistent.
- Deciding exactly where real-time communication is necessary.
- Designing payment coordination without falsely claiming payment verification.
- Balancing privacy and safety in a student ride-sharing context.

## Interview Discussion Points
CampusHop is especially useful for system-design interviews. Sahil can discuss deterministic ranking, relational schema design, transactions, row-level locks, concurrency, JWT authentication, authorization, geocoding/routing, real-time Socket.IO rooms, state transitions, safety features and how the architecture could evolve from one university to multiple campuses.
