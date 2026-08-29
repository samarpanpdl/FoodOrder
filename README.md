# FoodOrder

A full-stack food ordering application for cafes and restaurants built with React.js and Django. FoodOrder features table-based ordering, digital menus, admin order management, and secure authentication using Django REST Framework with Simple JWT.

## 📋 Project Overview

FoodOrder is a complete restaurant management and ordering system designed for modern food establishments. It streamlines the ordering process with digital menus, real-time order tracking, and comprehensive admin controls.

**Live Demo:** https://food-order-kappa-one.vercel.app

## 🛠️ Tech Stack

### Frontend
- **React.js** 18+ - UI framework
- **Axios** - HTTP client
- **CSS/Tailwind** - Styling
- **Responsive Design** - Mobile-first

### Backend
- **Django** - Python web framework
- **Django REST Framework** - API development
- **Simple JWT** - Authentication
- **PostgreSQL** - Database
- **Gunicorn** - WSGI server
- **Render** - Deployment platform

## 🎯 Key Features

### Customer Features
- 📱 **Digital Menu** - Browse food items with descriptions and prices
- 🛒 **Shopping Cart** - Add items and manage quantities
- 🪑 **Table-Based Ordering** - Order by table number
- 💳 **Secure Checkout** - Multiple payment options
- 📦 **Order Tracking** - Real-time order status
- 📜 **Order History** - View past orders
- ⭐ **Reviews** - Rate food and service
- 🔔 **Notifications** - Order status updates

### Restaurant Features
- 👨‍💼 **Admin Dashboard** - Manage orders
- 📋 **Menu Management** - Add/edit/remove items
- 📊 **Order Queue** - View and process orders
- 💰 **Sales Analytics** - Track revenue
- 👥 **User Management** - Manage staff and customers
- 🔧 **Settings** - Configure restaurant details

### Technical Features
- 🔐 **JWT Authentication** - Secure API access
- 🚀 **Real-time Updates** - Live order status
- 📱 **Responsive Design** - Works on all devices
- 🔒 **Secure Payments** - PCI compliant
- 🌐 **RESTful API** - Clean API design

## 🚀 Getting Started

### Prerequisites
- Node.js 14+
- Python 3.8+
- PostgreSQL
- Git
- npm/yarn

### Installation

1. **Clone the repository:**
```bash
git clone https://github.com/samarpanpdl/FoodOrder.git
cd FoodOrder
```

2. **Backend Setup:**
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

3. **Frontend Setup:**
```bash
cd frontend
npm install
npm start
```

## 📁 Project Structure

```
FoodOrder/
├── backend/
│   ├── config/           # Project settings
│   ├── apps/             # Django apps
│   │   ├── menu/         # Menu management
│   │   ├── orders/       # Order processing
│   │   └── auth/         # Authentication
│   ├── manage.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── pages/        # Page components
│   │   ├── services/     # API services
│   │   └── App.js
│   ├── package.json
│   └── public/
├── render.yaml           # Deployment config
└── README.md
```

## 🔗 API Endpoints

### Authentication
- `POST /api/auth/register/` - Register new user
- `POST /api/auth/login/` - User login
- `POST /api/auth/logout/` - User logout
- `POST /api/auth/refresh/` - Refresh token

### Menu
- `GET /api/menu/` - List all items
- `GET /api/menu/<id>/` - Get item details
- `GET /api/categories/` - List categories
- `POST /api/menu/` - Add menu item (admin)

### Orders
- `POST /api/orders/` - Create order
- `GET /api/orders/` - Get user orders
- `GET /api/orders/<id>/` - Get order details
- `PUT /api/orders/<id>/` - Update order status (admin)
- `DELETE /api/orders/<id>/` - Cancel order

### Tables
- `GET /api/tables/` - List tables
- `PUT /api/tables/<id>/` - Update table status

## 💻 Development

### Running Both Services

**Terminal 1 - Backend:**
```bash
cd backend
source venv/bin/activate
python manage.py runserver
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:8000`
- Admin Panel: `http://localhost:8000/admin`

## 📦 Environment Variables

### Backend (.env)
```
DEBUG=True
SECRET_KEY=your-secret-key
ALLOWED_HOSTS=localhost,127.0.0.1
DATABASE_URL=postgresql://user:password@localhost/foodorder
JWT_SECRET=your-jwt-secret
STRIPE_KEY=your-stripe-key
STRIPE_WEBHOOK_SECRET=your-webhook-secret
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:8000
REACT_APP_ENVIRONMENT=development
REACT_APP_STRIPE_KEY=your-stripe-key
```

## 🚀 Deployment

### Deploy to Render

The `render.yaml` file contains complete deployment configuration:

```yaml
databases:
  - name: cursorprojdb
    plan: free

services:
  - type: web
    plan: free
    name: foodorder-api
    runtime: python
    rootDir: backend
    buildCommand: bash build.sh
    startCommand: python -m gunicorn config.asgi:application
```

### Steps:
1. Connect your GitHub repository to Render
2. Render will detect `render.yaml` automatically
3. Configure environment variables in Render dashboard
4. Deploy!

## 🔐 Security Features

- JWT authentication with refresh tokens
- Password hashing with bcrypt
- CSRF protection
- CORS configuration
- SQL injection prevention
- XSS protection
- HTTPS in production
- Secure session handling

## 📱 Responsive Design

- Mobile-optimized interface
- Touch-friendly buttons
- Responsive grid layout
- Fast page loads
- Adaptive images

## 🧪 Testing

### Backend
```bash
cd backend
python manage.py test
```

### Frontend
```bash
cd frontend
npm test
```

## 📊 Database Models

- **User** - Customer and admin users
- **MenuItem** - Food items and details
- **Category** - Menu categories
- **Order** - Customer orders
- **OrderItem** - Items in order
- **Table** - Restaurant tables
- **Payment** - Payment information

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/YourFeature`)
3. Commit your changes
4. Push and create a Pull Request

## 🐛 Known Issues

- None at the moment. Please report any issues found!

## 📚 Learning Resources

- [Django REST Framework](https://www.django-rest-framework.org)
- [React Documentation](https://react.dev)
- [PostgreSQL Docs](https://www.postgresql.org/docs)
- [JWT Authentication](https://jwt.io)
- [Render Deployment](https://render.com/docs)

## 📄 License

This project is open source and available under the MIT License.

## 📧 Support

For questions or issues, please create an issue in the repository.

## 🎓 Future Enhancements

- [ ] Payment gateway integration (Stripe/PayPal)
- [ ] Push notifications
- [ ] Email receipts
- [ ] Reservation system
- [ ] Loyalty program
- [ ] Analytics dashboard
- [ ] Kitchen display system
- [ ] Mobile app (React Native)
- [ ] Delivery management
- [ ] Multi-restaurant support
