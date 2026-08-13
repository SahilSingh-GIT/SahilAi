# PaisaPilot

## Overview
PaisaPilot is an AI-assisted personal finance and expense-management application designed to reduce the friction of recording expenses while giving users deterministic, understandable financial insights. The product combines traditional finance features such as transactions, budgets and savings goals with lightweight AI features for natural-language expense entry and categorization.

Sahil implemented the project end-to-end using documentation and iterative engineering, covering the frontend, backend, database design, authentication, financial domain logic and AI integration.

## Problem
Most expense trackers require users to repeatedly fill amount, category, payment method, date and description fields. This friction makes consistent tracking difficult. At the same time, financial applications need reliable calculations rather than allowing an LLM to invent balances or financial statistics.

PaisaPilot therefore separates responsibilities: deterministic application logic handles financial calculations, while AI is used only where natural-language understanding or categorization improves usability.

## Core Features
- Secure user authentication with access/refresh-style session handling and user data isolation.
- Full transaction CRUD for income and expenses.
- Manual expense/income entry.
- Natural-language transaction entry, allowing a sentence to be parsed into structured transaction information.
- Automatic/category-assisted transaction categorization.
- Dashboard showing financial summaries and spending information.
- Budgets and budget tracking.
- Savings goals and progress tracking.
- Historical comparison and financial insight views across configurable recent periods.
- AI Finance Report 

## Technical Stack
Frontend: React, Vite, Tailwind CSS, shadcn-style UI components, Recharts.
Backend: Node.js, Express.js.
Database: PostgreSQL hosted on Neon with Prisma ORM.
Authentication: JWT/cookie-based authentication and bcrypt password hashing.
AI: local llama3.2:1b via Ollama, used for constrained natural-language tasks rather than financial arithmetic.

## Data and Financial Integrity
The relational data model includes users, categories, transactions, budgets and goals. Financial amounts are represented with fixed-precision PostgreSQL Decimal fields rather than floating-point values to avoid money-rounding errors. Referential behavior protects financial history, including restrictions around deleting categories that are already referenced by transactions or budgets.

Default categories are seeded idempotently so repeated setup does not create duplicates.

## Engineering Decisions
A central design decision was not to turn PaisaPilot into a generic finance chatbot. Core numbers such as totals, trends, budget consumption and goal progress remain deterministic. AI is limited to tasks where language understanding is valuable. This makes the system easier to explain, test and trust.

Another decision was to use PostgreSQL and Prisma because the domain has clear relationships and integrity requirements among users, categories, transactions, budgets and goals.

## Engineering Challenges
- Designing money storage without floating-point errors.
- Keeping AI-generated interpretation separate from deterministic finance calculations.
- Maintaining strict user-level isolation for financial records.
- Designing category deletion rules without damaging historical transactions.
- Creating an idempotent category seed process.
- Integrating a local LLM while keeping response formats constrained enough for application logic.

## Interview Discussion Points
PaisaPilot demonstrates Sahil's ability to reason about domain integrity, relational modeling, authentication, AI integration and product scope. Useful interview topics include why Decimal was chosen for money, where AI should and should not be used in finance, how user data isolation works, why PostgreSQL fits the domain and how natural-language expense input is converted into structured data.
