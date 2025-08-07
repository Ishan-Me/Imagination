# Imagination - AI Text to Image Generator

Imagination is a full-stack web application that allows users to generate images from text prompts using AI, manage their credits, and purchase more credits via Razorpay integration.

## Features

- **Text to Image Generation:** Turn your imagination into visuals using AI.
- **User Authentication:** Register and log in securely.
- **Credit System:** Each image generation costs credits; users can buy more credits.
- **Razorpay Integration:** Secure payment gateway for purchasing credits.
- **Responsive UI:** Built with React and Tailwind CSS for a modern look.
- **Testimonials & Steps:** See how it works and what users say.

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, Framer Motion, React Router, Axios, React Toastify
- **Backend:** Node.js, Express, MongoDB, Mongoose, JWT, Razorpay SDK, dotenv, bcryptjs
- **Other:** ClipDrop API for image generation

## Project Structure

```
Imagination/
  client/      # React frontend
  server/      # Node.js/Express backend
```

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm or yarn
- MongoDB instance (local or Atlas)
- Razorpay account (for API keys)
- ClipDrop API key

### Environment Variables

Create a `.env` file in both `client/` and `server/` directories.

#### Example for `server/.env`:

```
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIPDROP_API=your_clipdrop_api_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
CURRENCY=INR
```

#### Example for `client/.env`:

```
VITE_BACKEND_URL=http://localhost:4000
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

### Installation

#### 1. Clone the repository

```sh
git clone https://github.com/yourusername/imagination.git
cd imagination
```

#### 2. Install dependencies

**Backend:**

```sh
cd server
npm install
```

**Frontend:**

```sh
cd ../client
npm install
```

### Running the Application

#### 1. Start the backend server

```sh
cd server
npm run server
```

#### 2. Start the frontend development server

```sh
cd ../client
npm run dev
```

- Frontend will be available at [http://localhost:5173](http://localhost:5173)
- Backend will run at [http://localhost:4000](http://localhost:4000)

## Usage

1. Register or log in.
2. Generate images using text prompts.
3. If credits run out, purchase more via the "Buy Credits" page using Razorpay.
4. Download or share your generated images.

## Folder Structure

- [client/](client/) - React frontend
- [server/](server/) - Express backend

## License

This project is licensed under the MIT License.

---
