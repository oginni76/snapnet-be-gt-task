# EXPLANATION.md

I approached this task by first breaking down the requirements into core components:

Identified all required fields such as `id`, `title`, `priority`, `status`, `assignedTo`, `assignedBy`, and `createdAt`.

   Clearly separated what actions are allowed for:

   * **Assigner** → full control (update, delete, unassign)
   * **Assignee** → update status only

3. **API Design**
   Designed RESTful endpoints that map directly to the required operations:

   * Create task - validate input, attach this user as assigner. extracts title, priority and assignedto from request body
   extracts userid from x-user-id(middleware)
   then it validates the field and creates new task object which in default mode is pending
   assignedBy is derived from authenticated user
   task is stored in memory 
   status code 201 created is generated

   * Retrieve tasks
   * Update task - Locate task by ID, If not found → 404 then check if current user is the assigner, if not → 403 Forbidden then update allowed fields (title, priority) and returns updated task
   * Update task status - locate task, validate, check if user is the one that assigned it, validate status, update status and return task
   * Unassign task - locate task, verify assigner, set assignedTo to neutral value(0)
   * Delete task


   ** Built the system step-by-step:

   * Setup Express server
   * Add middleware for authentication
   * Implement in-memory data storage
   * Build controllers with validation and authorization
   * Connect routes

---

## Code Structure Decisions


* **controllers/** → Contains business logic for handling requests
* **routes/** → Defines API endpoints and maps them to controllers
* **middleware/** → Handles cross-cutting concerns (authentication)
* **types/** → Defines TypeScript interfaces and types
* **data/** → Simulates a database using an in-memory array

### Why this structure?

* Promotes **separation of concerns**
* Makes the code **easier to maintain and scale**


---

## Authorization Strategy

A simple header-based approach was used:

```
x-user-id: <number>
```

This value is extracted via middleware and attached to the request object.

Authorization checks were enforced at the controller level:

* Only the **assigner** can update, delete, or unassign tasks
* Only the **assignee** can update task status

This ensures strict adherence to the business rules.

---

## Assumptions Made

* Users are already authenticated, and `x-user-id` is trusted
* No user management system is required
* In-memory storage is sufficient for this implementation
* Task IDs are generated incrementally


---

## Improvements (If Given More Time)

If more time were available, the following improvements would be made:

### 1. Database Integration

* Replace in-memory storage with a real database
* Use libraries like `Joi` or `Zod` for stronger validation
* Implement proper authentication (JWT-based)
* Add role-based access control (RBAC)
* Centralized error handling middleware
* Custom error classes
* Add pagination for large datasets
* Improve filtering capabilities
* Add unit and integration tests (e.g., Jest, Supertest)
* Introduce logging (e.g., Winston, Morgan)

---

## Tools & AI Assistance

* Used a former repo i had on this
* ChatGpt for a typescript error while implementing

