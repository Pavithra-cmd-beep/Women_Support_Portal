# SheRise – Women Support & Awareness Portal

## About the Project
SheRise is a web-based Women Support and Awareness Portal developed using the MERN stack. It provides information about women's rights, government schemes, helplines, and support organizations.

The main aim is to make useful information easily accessible to visitors and provide an admin panel to manage resources.

## Features

### Visitor Features
- Browse women's rights information.
- View government schemes.
- Find helpline information.
- Explore support organizations.
- Search resources by title.
- Filter resources by category.
- View individual resource details.

### Admin Features
- Secure admin login.
- Admin dashboard.
- Add new resources.
- Edit existing resources.
- Delete resources.
- View total resources and category-wise counts.
- Admin logout.

## Technologies Used
- Frontend: React.js, HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- Database: MongoDB, Mongoose
- Authentication: JSON Web Token (JWT)
- Password Security: bcryptjs
- Routing: React Router
- API Communication: Fetch API

## Project Structure

```text
SHERISE/
├── client/
├── server/
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Frontend Setup

```bash
cd client
npm install
npm run dev
```

### 3. Backend Setup

Open another terminal:

```bash
cd server
npm install
```

Create a `.env` file inside the server folder with these variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_private_secret
```

Start the backend:

```bash
node server.js
```

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /api/auth/login | Admin login |
| GET | /api/resources | Get all resources |
| GET | /api/resources/:id | Get one resource |
| POST | /api/resources | Add resource |
| PUT | /api/resources/:id | Update resource |
| DELETE | /api/resources/:id | Delete resource |

Resource creation, updating and deletion require admin authentication.

## Database
The project uses MongoDB to store admin and resource information.

## Security
- Admin passwords are hashed using bcryptjs.
- JWT is used for admin authentication.
- Protected routes restrict admin operations.
- Environment variables store sensitive configuration.

## Project Status
The frontend, backend, database connection, resource management and admin authentication have been implemented and tested locally.

## Future Enhancements
- Deploy the application online.
- Improve accessibility and user experience.
- Add more verified women-support resources.

## Developed By
Divyadharshini C.
3rd BCA