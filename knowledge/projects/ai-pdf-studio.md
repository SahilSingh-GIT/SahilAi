# AI PDF Studio

## Overview
AI PDF Studio is a browser-based document workspace and PDF processing platform built around a versioned Workflow Engine. The project combines deterministic PDF operations, document intelligence and OCR while keeping processing responsibilities separated and recoverable.

Sahil implemented the application end-to-end using documentation and iterative development. A major engineering focus was evolving the project without breaking the stable workflow architecture.

## Core Architecture
PDF operations are executed through a centralized Workflow Engine rather than allowing UI components or intelligence modules to mutate files directly. The architecture includes a Planner, Capability Registry, Operation Registry, StorageService, DocumentSession, DocumentVersion model, viewer abstraction and separated toolbar/workspace UI.

Every mutating operation is expected to produce a controlled new document version and update the active session/workspace consistently.

## Implemented Document Operations
The toolset includes:
- Rotate pages.
- Delete pages.
- Native text search.
- Merge PDF.
- Split PDF.
- Watermark.
- Security features 
- Edit the pdf 
- AI Chat
- AI Summary
- AI Translated Summary
- Extract Importent insights topic from doc using AI

Compression was intentionally omitted from the Version 1 Document Tools scope rather than shipping an unreliable placeholder.

## Document Intelligence


Architecture:
Upload once-> work continuously->perform different operations-> download once 

The webapp recognizes the doc is in searchable format or not based on that it allows AI features 
AI intergartion has chat feature with pdf then key insights summary and translated summary 
## Document Intelligence
The intelligence subsystem analyzes document readiness and characteristics. It maintains process states and diagnostic information such as whether OCR is needed.

## Technical Stack
Frontend: React 18, PDF.js, and pdf-lib for PDF workspace/viewer UI.
Backend: Node.js, Express API.
Database: MongoDB.
AI & Document Intelligence: LangChain, ChromaDB, Google Gemini API.

Architecture: workflow operations, capability/operation registries, versioned document storage, sessions and intelligence analysis.


## Reliability Engineering
The Workflow Engine includes validation/error handling and stale-execution protection. PDF viewer work also required managing cancelled PDF.js renders and canvas recycling so repeated document changes do not leave conflicting render operations.

The project follows a rule of avoiding fake execution and placeholder success states. User-visible tools should perform real operations with loading, success and error states.

## Engineering Decisions
- Centralize all document mutations through the Workflow Engine.
- Keep document analysis/intelligence separate from mutation execution.
- Use versioned outputs rather than destructively overwriting the original document state.
- Prefer real progress reporting over artificial progress animations.
- Omit features that cannot be implemented reliably rather than shipping placeholders.

## Interview Discussion Points
AI PDF Studio demonstrates architecture refactoring, cross-language process integration, document versioning, workflow design and reliability. Strong discussion areas include process failure handling, versioned document state, separating diagnostics from execution and preserving a stable architecture while adding complex features.
