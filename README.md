# Task Management API

## Overview

This project is a **Task Management Backend API** built with **Node.js, Express, and TypeScript**.

It compiles javascript in the background without outputting the dist file

It allows users to:

* Create tasks
* Assign tasks to other users
* Update tasks
* Manage task status
* Enforce role-based permissions

---

## Tech Stack

* Node.js
* Express
* TypeScript
* In-memory data storage (Array)

---

## Project Structure

```
src/
├── controllers/
│   └── task.controller.ts
├── routes/
│   └── task.routes.ts
├── middleware/
│   └── auth.middleware.ts
├── types/
│   └── task.ts
├── data/
│   └── tasks.ts
└── index.ts
```

---

## Getting Started

``` When you clone this repo cd in your terminal into the task-api folder ```

### 1. Install Dependencies

```bash
npm install
```

### 2. Run the Server

```bash
npm run dev
```

Server runs on:

```
http://localhost:3000
```

---

## Authentication

This API uses a simple header-based authentication:

```
x-user-id: <number>
```

Example:

```
x-user-id: 1
```

This is used to determine:

* Task assigner
* Task assignee
* Authorization rules

---

## Task Model

```ts
{
  id: number;
  title: string;
  priority: string;
  status: 'pending' | 'in-progress' | 'completed';
  assignedTo: number;
  assignedBy: number;
  createdAt: string;
}
```

---

## API Endpoints

### 1. Create Task

**POST /tasks**

#### Request Body

```json
{
  "title": "Complete assessment",
  "priority": "high",
  "assignedTo": 2
}
```

#### Headers

```
x-user-id: 1
```

#### Response

```json
{
  "id": 1,
  "title": "Complete assessment",
  "priority": "high",
  "status": "pending",
  "assignedTo": 2,
  "assignedBy": 1,
  "createdAt": "2026-03-18T12:00:00Z"
}
```

---

### 2. Get All Tasks

**GET /tasks**

#### Optional Query Params

* `assignedTo`
* `status`

Example:

```
/tasks?assignedTo=2&status=pending
```

---

### 3. Update Task (Assigner Only)

**PATCH /tasks/:id**

#### Headers

```
x-user-id: <assignerId>
```

#### Body

```json
{
  "title": "Updated title",
  "priority": "low"
}
```

---

### 4. Update Task Status (Assignee Only)

**PATCH /tasks/:id/status**

#### Headers

```
x-user-id: <assigneeId>
```

#### Body

```json
{
  "status": "in-progress"
}
```

---

### 5. Unassign Task (Assigner Only)

**PATCH /tasks/:id/unassign**

---

### 6. Delete Task (Assigner Only)

**DELETE /tasks/:id**

---

## Authorization Rules

| Action        | Allowed User |
| ------------- | ------------ |
| Create Task   | Any user     |
| Update Task   | Assigner     |
| Delete Task   | Assigner     |
| Unassign Task | Assigner     |
| Update Status | Assignee     |

---


## Features Implemented

* RESTful API design
* Role-based authorization (assigner vs assignee)
* Middleware-based authentication
* Input validation
* Error handling with proper HTTP status codes
* Filtering support for tasks
* Clean and modular architecture

---

## Example Test (Postman)

### Create Task

* Method: POST

* URL: `http://localhost:3000/tasks`

* Headers:

  * `Content-Type: application/json`
  * `x-user-id: 1`

* Body:

```json
{
  "title": "Test Task",
  "priority": "high",
  "assignedTo": 2
}
```

