{
  "success": true,
  "requests": [
    {
      "_id": "6b2dd0d3cf475d64779f91c6",
      "item": {
        "_id": "6b2dcfb3cf475d64779f91c5",
        "name": "Scientific Calculator",
        "category": "Electronics",
        "condition": "Good"
      },
      "owner": {
        "_id": "6b2dcefccf475d64779f91c4",
        "username": "Assi"
      },
      "borrower": {
        "_id": "6b2a4bd2b2ccd3f408879c7f",
        "username": "Assand"
      },
      "dueDate": "2027-01-10T12:00:00.000Z",
      "status": "pending",
      "returnedAt": null,
      "requestDate": "2026-12-25T02:11:31.285Z",
      "__v": 0
    }
  ]
}


Request accepted:
{
  "success": true,
  "message": "Request approved successfully",
  "request": {
    "_id": "6b2dd0d3cf475d64779f91c6",
    "item": "6b2dcfb3cf475d64779f91c5",
    "owner": "6b2dcefccf475d64779f91c4",
    "borrower": "6b2a4bd2b2ccd3f408879c7f",
    "dueDate": "2027-01-10T12:00:00.000Z",
    "status": "approved",
    "returnedAt": null,
    "requestDate": "2026-12-25T02:11:31.285Z",
    "__v": 0
  }
}

borrower's request approved:
{
  "success": true,
  "requests": [
    {
      "_id": "6b2dd0d3cf475d64779f91c6",
      "item": {
        "_id": "6b2dcfb3cf475d64779f91c5",
        "name": "Scientific Calculator",
        "category": "Electronics",
        "condition": "Good"
      },
      "owner": {
        "_id": "6b2dcefccf475d64779f91c4",
        "username": "Assi"
      },
      "borrower": {
        "_id": "6b2a4bd2b2ccd3f408879c7f",
        "username": "Assand"
      },
      "dueDate": "2027-01-10T12:00:00.000Z",
      "status": "approved",
      "returnedAt": null,
      "requestDate": "2026-12-25T02:11:31.285Z",
      "__v": 0
    }
  ]
}

# BorrowBack

A shared object management and borrowing platform.

## Technologies

- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- JWT Authentication
- bcryptjs

## Installation

1. Install Node.js.
2. Install MongoDB.
3. Open the backend folder.
4. Run npm install.
5. Configure the .env file.
6. Run npm run dev.

## API Endpoints

### Authentication

POST /api/auth/login

### Users

POST /api/users
GET /api/users
GET /api/users/:id

### Items

POST /api/items
GET /api/items
GET /api/items/:id
PUT /api/items/:id
DELETE /api/items/:id

### Borrowing Requests

POST /api/requests
GET /api/requests
GET /api/requests/:id
GET /api/requests/overdue
PATCH /api/requests/:id/decision
PATCH /api/requests/:id/return-request
PATCH /api/requests/:id/confirm-return

T1
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZiMmU0YjVhMmQ2YWNmMzNlN2U5M2IwOSIsImlhdCI6MTc5ODE5NzEwMiwiZXhwIjoxNzk4MjgzNTAyfQ.NJPXX8SHJKVHaBBNy4CVk3I7T-P3DjN4Mhd9286gt50

T2
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZiMmU1MWMxMmQ2YWNmMzNlN2U5M2IwYiIsImlhdCI6MTc5ODE5NzgzNiwiZXhwIjoxNzk4Mjg0MjM2fQ.7X4EhnIDz85gCUd0V33TYGH1Nbdbf5qeYaO0-SJZUBw