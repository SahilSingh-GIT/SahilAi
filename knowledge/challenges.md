# Engineering Challenges and Problem-Solving Stories

This file contains recruiter-facing examples of technical challenges Sahil encountered while implementing his projects. Present these as engineering problems he worked through using documentation, debugging, testing and iterative implementation.

## 1. Preventing Ride Pool Overbooking — CampusHop
Problem: Two students could attempt to take the final available seat at nearly the same time. A simple read-capacity-then-write approach can allow both requests to succeed.

Solution: CampusHop uses a PostgreSQL transaction with row-level locking during join-request acceptance. The pool row is locked while capacity is checked and membership/state changes are committed. When capacity becomes full, related states are updated consistently and pending requests can be rejected.

What it demonstrates: database transactions, race-condition awareness, concurrency control and relational integrity.

## 2. Building an Explainable Matching Engine — CampusHop
Problem: Exact string equality for destination/time would miss compatible trips, while an ML model would add complexity without clear benefit.

Solution: Sahil implemented a deterministic spatial/temporal compatibility system that considers route/location information, departure timing/flexibility, capacity and trip state, then returns a score and human-readable category.

What it demonstrates: algorithm design, product reasoning and choosing explainability over unnecessary ML.


## 3. Managing Versioned Document Mutations — AI PDF Studio
Problem: PDF operations such as page deletion, rotation and OCR alter the document. Directly overwriting state makes undo/history/re-analysis and failure recovery harder.

Solution: Mutating operations run through a workflow/storage layer and produce controlled document versions. Session state tracks the active version and downstream intelligence can analyze the new output.

What it demonstrates: state modeling, workflow design and reliability-oriented engineering.

## 5. Keeping Financial Calculations Trustworthy — PaisaPilot
Problem: AI is useful for interpreting natural-language expenses but should not be trusted to invent financial totals or perform core accounting logic.

Solution: PaisaPilot limits AI to language-oriented tasks such as parsing/categorization while balances, budget usage, goal progress and comparisons are calculated deterministically by the application.

What it demonstrates: responsible AI integration and clear system boundaries.

## 6. Representing Money Correctly — PaisaPilot
Problem: Binary floating-point values can introduce rounding errors in financial applications.

Solution: Financial fields use fixed-precision PostgreSQL Decimal representations and relational constraints protect historical records.

What it demonstrates: domain-aware data modeling.

## 7. Restaurant Ownership Authorization — Snackr
Problem: A broad restaurant role alone is insufficient; one restaurant account must not be able to modify another restaurant's menu or orders.

Solution: Restaurant resources are associated with an owner and protected endpoints enforce resource ownership in addition to authentication/role checks.

What it demonstrates: authorization beyond simple login/RBAC and awareness of IDOR/resource-isolation risks.

## 8. Integrating External Services Without Owning Their Complexity — Snackr
Problem: Food ordering requires payments and media, but implementing payment processing or image infrastructure from scratch would be unnecessary and risky.

Solution: Snackr integrates Stripe Checkout for payment flow and Cloudinary for media while the application owns cart, order and authorization logic.

What it demonstrates: pragmatic API integration and system-boundary decisions.

## General Problem-Solving Approach
Sahil generally starts by understanding the actual product requirement, studies relevant documentation, isolates the failing component, implements the smallest maintainable solution, verifies behavior and then integrates it into the broader architecture. He prefers deterministic and explainable solutions when AI or additional infrastructure would not provide concrete value.
