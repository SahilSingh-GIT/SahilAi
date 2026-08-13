# Snackr

## Overview
Snackr is a full-stack food discovery, ordering and restaurant-management platform. It combines a customer ordering experience, restaurant-side management tools and focused Generative AI features. Sahil implemented the application end-to-end using documentation and iterative development.

## Product Scope
The customer experience supports discovering restaurants and food, searching/filtering menus, viewing food details, managing a cart, checkout, order history, saved foods, user profiles and restaurant reviews.

Restaurant owners receive an operational dashboard for restaurant/profile management, menu and food CRUD, order tracking and order-status updates.

Generative AI is intentionally used for bounded product features rather than as a generic chatbot. Gemini-powered capabilities include generating food descriptions and analyzing/summarizing restaurant reviews.

There is reels feature also most people watch the reels or youtube about food then they order  most of customer trigger by this food videos so this project has that reel watching feature also with light recomentdation engine reel will be suggested basd on you activity you watch you can order wacthing the reels only the same food which you are watching 
## Technical Stack
Frontend: React.js, Vite, Tailwind CSS, React Router, Redux Toolkit, Axios.
Backend: Node.js, Express.js.
Database: MongoDB with Mongoose schemas.
Authentication: JWT role-based auth and bcryptjs.
Media: Cloudinary.
Payments: Razorpay payment gateway.
AI: Google Gemini API.

## Customer Features
- Authentication and user profile management.
- Restaurant and food discovery.
- Search and filtering.
- Restaurant menus and food-item browsing.
- Cart management with quantity/subtotal handling.
- Razorpay Checkout flow.
- Order creation and order history.
- Detailed order views including delivery, payment and status information.
- Saved-food/wishlist functionality.
- Restaurant rating and review submission.
- Reels based food ordering 
## Restaurant Features
- Restaurant-owner role and ownership association.
- Resource-level authorization so owners manage only their own restaurant resources.
- Restaurant profile management.
- Menu and food-item CRUD.
- Availability and vegetarian metadata for food items.
- Order management and status updates.
- Dashboard views based on real application data.

## AI Features
Snackr uses Gemini for focused assistance:
1. Food Description Generation — assists restaurant owners in producing useful menu descriptions from food information.
2. Restaurant Review Analysis — summarizes or analyzes customer feedback to surface useful patterns without replacing the underlying reviews.

The AI layer is intentionally limited. Recommendation engines, embeddings, a chatbot and unnecessary microservices were excluded from the finalized product scope so the application remained focused and maintainable.

## Engineering Challenges
- Preserving a reliable checkout-to-order workflow around Stripe redirect/session handling.
- Maintaining authentication while migrating and polishing the frontend.
- Enforcing restaurant ownership authorization rather than relying only on broad roles.
- Keeping cart totals and order data synchronized across frontend and backend.
- Handling Cloudinary-backed image/profile workflows.
- Integrating Gemini without allowing AI functionality to dominate the core food-ordering product.

## Engineering Decisions
MongoDB/Mongoose fits the existing application and food/restaurant document structures, while ownership references connect users to restaurant resources. Protected routes and resource ownership checks prevent one restaurant account from modifying another restaurant's data.

Razorpay is used for payment checkout instead of implementing payment processing directly. Cloudinary handles uploaded media. Redux Toolkit is used where shared client state benefits from centralized management.

## Interview Discussion Points
Snackr can be discussed as a practical full-stack product rather than merely CRUD. Strong topics include payment workflow integration, restaurant ownership authorization, cart/order state, role-based application flows, media handling and the decision to use AI only for bounded features that provide clear value.
