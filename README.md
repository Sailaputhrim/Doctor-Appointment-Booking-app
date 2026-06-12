# Doctor Appointment Booking System

A full-stack Doctor Appointment Booking System that enables patients to search doctors, view profiles, book appointments, and manage healthcare interactions through a secure and user-friendly platform.

## Live Demo

### Patient Portal
https://doctor-appointment-booking-app-indol.vercel.app

### Admin Panel
https://doctor-appointment-booking-app-a6ez.vercel.app

### Backend API
https://doctor-appointment-booking-app-a5ei.onrender.com

---

## Features

### Patient Features
- User Registration and Login
- JWT Authentication
- Browse Doctors by Specialty
- View Doctor Profiles
- Book Appointments
- Manage User Profile
- View Appointment History
- Responsive User Interface

### Admin Features
- Secure Admin Login
- Add New Doctors
- Manage Doctor Profiles
- View Doctor Listings
- Manage Appointments
- Upload Doctor Images via Cloudinary

### Backend Features
- RESTful API Architecture
- MongoDB Atlas Integration
- Cloudinary Image Storage
- JWT-based Authentication
- Secure Data Handling
- Appointment Management System

---

## Tech Stack

### Frontend
- React.js
- Vite
- React Router DOM
- Axios
- Tailwind CSS

### Backend
- Node.js
- Express.js
- JWT Authentication
- Multer

### Database
- MongoDB Atlas
- Mongoose

### Cloud Services
- Cloudinary

### Deployment
- Frontend: Vercel
- Admin Panel: Vercel
- Backend: Render

---

## Project Structure

```text
Doctor-Appointment-Booking-app
│
└── Doctor_Appointment_Booking_App-main
    │
    ├── frontend
    │   ├── src
    │   ├── public
    │   └── package.json
    │
    ├── admin
    │   ├── src
    │   ├── public
    │   └── package.json
    │
    ├── backend
    │   ├── config
    │   ├── controllers
    │   ├── middleware
    │   ├── models
    │   ├── routes
    │   ├── server.js
    │   └── package.json
    │
    └── README.md
```

## Installation

### Clone Repository

```bash
git clone https://github.com/Sailaputhrim/Doctor-Appointment-Booking-app.git
cd Doctor-Appointment-Booking-app
cd Doctor_Appointment_Booking_App-main
```

### Backend Setup

```bash
cd backend
npm install
npm run server
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### Admin Setup

```bash
cd admin
npm install
npm run dev
```

---

## Environment Variables

### Backend (.env)

```env
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_admin_password

CLOUDINARY_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_SECRET_KEY=your_api_secret
```

### Frontend/Admin (.env)

```env
VITE_BACKEND_URL=your_backend_url
```

---

## Deployment

### Frontend
Hosted on Vercel

### Admin Panel
Hosted on Vercel

### Backend
Hosted on Render

### Database
MongoDB Atlas

### Image Storage
Cloudinary

---

## Author

Developed a full-stack Doctor Appointment Booking System using React.js, Node.js, Express.js, MongoDB Atlas, Cloudinary, Vercel, and Render. The platform enables patients to browse doctors, book appointments, and allows administrators to manage doctors and appointments through a secure dashboard.
