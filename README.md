# E-Commerce System

A simple E-Commerce system with a Laravel backend and a Custom Framework + jQuery Mobile frontend.

## Features
- **Backend**: Laravel API with Products, Orders, and Cart management.
- **Frontend**: Mobile-first design using jQuery Mobile and custom styling.
- **DevOps**: Dockerized application with CI/CD pipelines (GitHub Actions & Jenkins).

## Setup

### Docker
```bash
docker-compose up --build
```

### Manual
**Backend:**
```bash
cd backend
composer install
php artisan migrate --seed
php artisan serve
```

**Frontend:**
Open `frontend/index.html` in a browser.
