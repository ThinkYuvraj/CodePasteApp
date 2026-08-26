# CodePaste Application Architecture & Technical Documentation

Welcome to the architectural documentation for **CodePaste** — a modern, cloud-connected code snippet management and sharing web application built using **React**, **Redux Toolkit**, **Node.js**, **Express**, and **MongoDB Atlas**.

---

## 1. System Architecture Overview

The application follows a full-stack client-server architecture with hybrid offline-first persistence capabilities:

```mermaid
graph TD
    User([User / Browser])
    
    subgraph Frontend [React + Vite Single Page Application]
        UI[React UI Components]
        RTK[Redux Toolkit Store]
        LS[(Local Storage Fallback)]
        
        UI <--> RTK
        RTK <--> LS
    end
    
    subgraph Backend [Express API Server / Vercel Serverless]
        API[Express REST API Router]
        Middleware[CORS & Body Parser Middleware]
        Mongoose[Mongoose ODM]
        
        API --> Middleware
        Middleware --> Mongoose
    end
    
    subgraph Database [MongoDB Cloud Cluster]
        Atlas[(MongoDB Atlas Cluster0)]
    end
    
    User <--> UI
    RTK <-->|HTTP / JSON REST API| API
    Mongoose <-->|MongoDB Wire Protocol| Atlas
```

---

## 2. Use Case Diagram

The following Mermaid diagram outlines the primary actors and system use cases provided by CodePaste:

```mermaid
flowchart LR
    Actor[User / Developer]

    subgraph CodePaste System
        UC1((Create Code Snippet))
        UC2((Edit Snippet))
        UC3((View Snippet Details))
        UC4((Search & Filter Pastes))
        UC5((Copy Code to Clipboard))
        UC6((Share via Link & QR Code))
        UC7((Download Raw Code File))
        UC8((Delete Snippet))
        UC9((Bulk Reset Pastes))
    end

    Actor --> UC1
    Actor --> UC2
    Actor --> UC3
    Actor --> UC4
    Actor --> UC5
    Actor --> UC6
    Actor --> UC7
    Actor --> UC8
    Actor --> UC9

    UC1 -.->|Includes| SyntaxSelect[Select Language Syntax]
    UC1 -.->|Includes| TagAssign[Assign Tags]
    UC6 -.->|Generates| QRCodeGen[Generate QR Code SVG]
```

---

## 3. Application Workflow & Sequence Diagrams

### 3.1 Paste Creation & Persistence Workflow

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant Component as Home.jsx (Editor)
    participant Redux as pasteSlice (AsyncThunk)
    participant Express as Express API Server
    participant DB as MongoDB Atlas

    User->>Component: Fills title, code, language, tags & clicks "Save Snippet"
    Component->>Redux: dispatch(createPaste(pasteData))
    Redux->>Express: POST /api/pastes (JSON Payload)
    
    alt Database Connected
        Express->>DB: Paste.create(pasteData)
        DB-->>Express: Returns Saved Mongo Document
        Express-->>Redux: HTTP 201 Created (JSON Document)
        Redux->>Redux: Update Redux State + Sync to localStorage
        Redux-->>Component: Toast Notification ("Paste Created Successfully!")
    else DB / Network Disconnected
        Express-->>Redux: Network Error / Timeout
        Redux->>Redux: Save to local state + localStorage fallback
        Redux-->>Component: Toast Notification ("Saved Locally!")
    end

    Component->>User: Redirects to Snippet Repository (/pastes)
```

### 3.2 Snippet Search & Interactive View Workflow

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant Repo as Paste.jsx (Repository)
    participant View as ViewPaste.jsx
    participant Modal as ShareModal.jsx
    participant Express as Express API Server

    User->>Repo: Enters search keyword / selects tag filter
    Repo->>Repo: Filters list in real-time by title, content & tags
    User->>Repo: Clicks "View Snippet"
    Repo->>View: Navigate to /paste/:id
    View->>Express: GET /api/pastes/:id
    Express->>Express: Increment View Counter
    Express-->>View: Returns Paste Payload + Updated Views
    User->>View: Clicks "Share Snippet"
    View->>Modal: Open ShareModal (renders QR Code & Copy Link)
    Modal-->>User: Displays SVG QR Code + Copy confirmation
```

---

## 4. Data Model Schema

### MongoDB Mongoose Schema (`Paste`)

| Field | Type | Required | Default | Description |
| :--- | :--- | :--- | :--- | :--- |
| `_id` | ObjectId / String | Yes | Auto Generated | Unique primary identifier |
| `title` | String | Yes | N/A | Title of the code snippet |
| `content` | String | Yes | N/A | Main code / text content |
| `language` | String | No | `'javascript'` | Syntax language classifier |
| `tags` | Array of Strings | No | `[]` | Categorization tags |
| `views` | Number | No | `0` | Cumulative view counter |
| `isPrivate` | Boolean | No | `false` | Access control flag |
| `customId` | String | No | Custom String | Optional custom slug/id |
| `createdAt` | Date | Yes | `Date.now()` | Creation timestamp |
| `updatedAt` | Date | Yes | `Date.now()` | Last modification timestamp |

---

## 5. Deployment Setup Guide

### 5.1 Vercel Deployment (Recommended)
The repository includes pre-configured serverless handlers in [`api/index.js`](file:///c:/Users/think/Downloads/CodePasteApp/api/index.js) and [`vercel.json`](file:///c:/Users/think/Downloads/CodePasteApp/vercel.json).

1. Push code to GitHub repository.
2. Import project into Vercel Dashboard.
3. Configure Environment Variables in Vercel settings:
   - `MONGODB_URI`: `mongodb+srv://thinkyuvraj_db_user:zezTwM63CTJFRYwI@cluster0.je3hzez.mongodb.net/codepaste?retryWrites=true&w=majority`
4. Deploy! Vercel handles static Vite assets and serverless `/api/*` endpoints seamlessly.

### 5.2 Render / Railway / Docker Deployment
To run as a persistent Node.js Express server:

- **Build Command**: `npm run build`
- **Start Command**: `npm run start` (Runs `node server/index.js`)
- **Environment Variables**:
  - `PORT`: `5000`
  - `MONGODB_URI`: `mongodb+srv://thinkyuvraj_db_user:zezTwM63CTJFRYwI@cluster0.je3hzez.mongodb.net/codepaste?retryWrites=true&w=majority`
  - `NODE_ENV`: `production`

---

## 6. Security & Resiliency

1. **Sanitization & Escaping**: All rendered code blocks sanitize HTML execution to prevent XSS vulnerabilities.
2. **Offline Resilience**: Redux Toolkit is wired with local storage sync, ensuring the app remains fully functional even if MongoDB network connection drops.
3. **Database Timeout Protection**: MongoDB connection logic enforces a 5000ms selection timeout with graceful API fallback so the web app never hangs or crashes.
