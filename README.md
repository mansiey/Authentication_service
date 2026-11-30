# Authentication Services

A collection of backend authentication services built using **Node.js and Express.js**, demonstrating user authentication and authorization with two different database technologies: **MongoDB and PostgreSQL**.

The repository contains two independent implementations of the same authentication system, each using its respective database and ORM.

## Implementations

### 1. MongoDB Authentication Service

**Tech Stack:** Node.js, Express.js, MongoDB, Mongoose, JWT, bcrypt

A RESTful authentication service implementing:
- User registration and login.
- Password hashing and verification using bcrypt.
- JWT-based authentication using access and refresh tokens.
- Authentication middleware for protecting routes.
- MongoDB integration using Mongoose.

### 2. PostgreSQL Authentication Service

**Tech Stack:** Node.js, Express.js, PostgreSQL, Drizzle ORM

A RESTful authentication service implementing:
- User registration and login.
- Authentication middleware for protecting routes.
- PostgreSQL integration using Drizzle ORM.

## Repository Structure

```text
Authentication-Services/
│
├── auth_1/
│   └── Authentication Service
│
├── auth_2/
│   └── Authentication Service
│
└── README.md
```

*Each implementation is maintained independently with its own dependencies, configuration, and database integration.*

## Key Highlights

- Implementation of authentication and authorization using JWT.
- Secure password storage using bcrypt.
- Access and refresh token mechanisms.
- Protected API routes using authentication middleware.
- Practical implementation of authentication with both SQL and NoSQL databases.
- Comparison of Mongoose and Drizzle ORM approaches.

## Purpose

The purpose of this repository is to explore and implement backend authentication using different database technologies while understanding their respective approaches to data modelling, database integration, and user management.
