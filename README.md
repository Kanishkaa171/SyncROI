# SyncROI — Meeting Intelligence & ROI Analytics

**Turn Meeting Time Into Measurable Insights.**

SyncROI is a SaaS-based meeting intelligence platform designed to help organisations understand meeting costs, identify asynchronous communication opportunities, and make data-driven workplace decisions.

Meetings consume valuable employee time and organisational resources. SyncROI addresses this challenge by analysing meeting information, estimating financial costs, identifying potentially unnecessary meetings, and presenting meaningful insights through an interactive analytics dashboard.

---

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [How It Works](#how-it-works)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Business Logic](#business-logic)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Future Scope](#future-scope)
- [Author](#author)

---

## Overview

SyncROI focuses on the often-overlooked operational cost of workplace meetings.

Rather than simply tracking the number of meetings conducted, the platform helps organisations understand:

- How much employee time is spent in meetings.
- What meetings potentially cost the organisation.
- Which meetings could be replaced with asynchronous communication.
- How much employee time could potentially be reclaimed.
- How meeting expenditure and patterns vary across departments.

The objective is to encourage intentional collaboration, reduce unnecessary meetings, and improve the utilisation of organisational resources.

## Key Features

### 1. Meeting Cost Analysis
- Calculates estimated meeting expenditure based on attendee count, duration, and hourly employee rates.
- Provides financial insights into employee time spent in meetings.
- Helps organisations understand the operational cost of collaboration.

### 2. Meeting Audit
- Records and analyses meeting information.
- Evaluates meeting agendas.
- Identifies meetings that may require better planning.
- Provides structured insights into meeting effectiveness.

### 3. Async Intelligence
- Identifies potentially repetitive or short meetings suitable for asynchronous communication.
- Evaluates meeting information to detect async opportunities.
- Tracks meetings marked for async conversion.
- Estimates potentially avoided meeting expenditure and reclaimed employee-hours.

### 4. Interactive Dashboard
- Displays key meeting and productivity-related metrics.
- Tracks estimated meeting expenditure and potential savings.
- Visualises departmental spending patterns.
- Provides interactive charts for analysing organisational meeting data.

### 5. Meeting History
- Maintains records of analysed meetings.
- Allows users to review previous meeting audits.
- Tracks meeting analysis and conversion decisions.

### 6. User Authentication
- User registration and login.
- Google authentication.
- JWT-based authentication.
- Protected application routes.

---

## How It Works

SyncROI follows a four-stage workflow:

| Stage | Process | Description |
|---|---|---|
| 01 | Record Meetings | Enter meeting details and relevant information. |
| 02 | Analyse Costs | Calculate the estimated financial cost of meetings. |
| 03 | Identify Opportunities | Detect meetings that could potentially move to asynchronous communication. |
| 04 | Track Performance | Monitor expenditure, estimated savings, and reclaimed employee-hours. |

---

## Technology Stack

**Frontend**
- React.js
- Vite
- React Router DOM
- Axios
- Recharts
- Lucide React
- CSS3

**Backend**
- Node.js
- Express.js
- REST APIs

**Database**
- MongoDB
- Mongoose

**Authentication**
- Google OAuth 2.0
- JSON Web Tokens (JWT)

---

## Project Structure

```text
SyncROI/
│
├── frontend/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       └── main.jsx
│
├── backend/
│   ├── config/
│   ├── models/
│   ├── controllers/
│   ├── services/
│   ├── routes/
│   ├── middleware/
│   └── server.js
│
└── README.md
```

---

## Business Logic

SyncROI uses meeting information to calculate financial and operational estimates.

### Meeting Cost

`Meeting Cost = Number of Attendees × Meeting Duration (Hours) × Hourly Rate`

### Reclaimed Employee-Hours

`Reclaimed Hours = Number of Attendees × Meeting Duration (Hours)`

### Estimated Focus Recovery

`Focus Recovery = Number of Attendees × 20 Minutes`

The platform uses an assumed 20-minute recovery period per attendee for its focus recovery estimate.

### Async Opportunity Identification

The platform evaluates meeting details, including meeting titles and duration, to identify potentially repetitive or short meetings that could be handled through asynchronous communication.

All financial savings and productivity-related figures are estimates. They do not represent guaranteed cash savings or directly measured productivity improvements.

---

## Getting Started

Follow these instructions to run SyncROI locally.

### Prerequisites

- Node.js
- npm
- MongoDB Atlas account or local MongoDB instance
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/SyncROI.git
cd SyncROI
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Configure Backend Environment

Create a `.env` file inside the `backend` directory and add the required environment variables.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GOOGLE_CLIENT_ID=your_google_client_id
```

### 4. Install Frontend Dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 5. Configure Frontend Environment

Create a `.env` file inside the `frontend` directory.

```env
VITE_GOOGLE_CLIENT_ID=your_google_client_id
```

Configure any additional environment variables required by your frontend API configuration.

### 6. Run the Application

Start the backend:

```bash
cd backend
npm run dev
```

Start the frontend in a separate terminal:

```bash
cd frontend
npm run dev
```

Open the local URL provided by Vite to access the application.

---

## Future Scope

- Google Calendar integration for automated meeting data collection.
- Slack and Microsoft Teams integration.
- Advanced recurring meeting analysis.
- Enhanced departmental analytics.
- Automated meeting recommendations.
- Exportable organisational reports.
- Advanced role-based access control.

---

## Author

**Kanishkaa Roy**

B.Tech Computer Science and Engineering

GitHub: https://github.com/Kanishkaa171/SyncROI.git


---

**SyncROI — Intelligence for Better Workplace Decisions.**
