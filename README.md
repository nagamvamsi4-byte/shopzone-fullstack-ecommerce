# ShopZone – Full-Stack E-Commerce Application

ShopZone is a full-stack e-commerce web application built using React and Django REST Framework. It provides product browsing, user authentication, shopping cart management, checkout, and order tracking.

## Features

- User registration and login
- JWT-based authentication
- User profile management
- Profile photo upload and removal
- Product listing and product images
- Product categories
- Shopping cart management
- Add, update, and remove cart items
- Checkout and order creation
- Order history and order details
- Shipping address and payment status display

## Technology Stack

### Frontend
- React
- JavaScript
- Vite
- HTML
- CSS

### Backend
- Python
- Django
- Django REST Framework
- Simple JWT

### Database
- MySQL

## Project Structure

```text
New folder (2)/
├── frontend/
│   └── ecommerce-frontend/
│       ├── src/
│       ├── public/
│       └── package.json
│
├── backend/
│   └── ecommerce/
│       ├── accounts/
│       ├── products/
│       ├── categories/
│       ├── cart/
│       ├── orders/
│       ├── ai_engine/
│       ├── ecommerce/
│       ├── manage.py
│       └── requirements.txt
│
├── .gitignore
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd YOUR_REPOSITORY_NAME
```

### 2. Backend Setup

Open a terminal:

```bash
cd backend/ecommerce
python -m venv venv
```

Activate the virtual environment on Windows:

```powershell
.\venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file using `.env.example` and configure your local MySQL database credentials.

Run migrations:

```bash
python manage.py migrate
```

Start the backend:

```bash
python manage.py runserver
```

Backend URL: http://127.0.0.1:8000/

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend/ecommerce-frontend
npm install
npm run dev
```

Open the frontend at:

http://localhost:5173/

## API Overview

| Module | Endpoint |
|---|---|
| Accounts | `/api/accounts/` |
| Products | `/api/products/` |
| Categories | `/api/categories/` |
| Cart | `/api/cart/` |
| Orders | `/api/orders/` |

## Current Project Status

The core e-commerce workflows have been implemented and tested locally, including authentication, product browsing, cart operations, checkout, and order management.

## Future Improvements

- Automated testing
- Deployment and production configuration
- Additional security improvements
- Enhanced product search and filtering

## Author

Developed as a full-stack web development portfolio project.
