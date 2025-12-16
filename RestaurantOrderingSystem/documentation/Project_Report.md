# Tech Savannah Restaurant Ordering System - Project Report

## Project Overview
A comprehensive restaurant ordering system built for authentic Kenyan cuisine, featuring both web and mobile applications with real-time order tracking.

## Technology Stack

### Backend
- **Framework**: Spring Boot 3.2.0
- **Language**: Java 17
- **Database**: H2 (development), MySQL (production)
- **Build Tool**: Maven
- **API Documentation**: SpringDoc OpenAPI

### Frontend
- **Web**: HTML5, CSS3, JavaScript (ES6+)
- **Mobile**: React Native with Expo
- **State Management**: React Context API
- **Storage**: AsyncStorage (mobile)

## Features

### Core Functionality
1. **Menu Management**
   - Dynamic menu loading from backend API
   - Food item images and descriptions
   - Price display in Kenyan Shillings (KES)

2. **Shopping Cart**
   - Add/remove items
   - Quantity management
   - Real-time total calculation
   - Persistent storage (mobile)

3. **Order Processing**
   - Customer information collection
   - M-Pesa payment simulation
   - Order confirmation
   - Real-time status tracking

4. **Order Status Tracking**
   - 5-stage progress: PENDING → CONFIRMED → PREPARING → READY → DELIVERED
   - Visual progress indicators
   - Automatic status updates

### Kenyan Cuisine Menu
- Nyama Choma (Grilled Meat)
- Ugali (Cornmeal Staple)
- Irio (Mashed Peas & Potatoes)
- Samosa (Fried Pastries)
- Mandazi (Sweet Bread)
- Pilau (Spiced Rice)
- Sukuma Wiki (Collard Greens)
- And more authentic dishes

## API Endpoints

### Menu API
- `GET /api/menu` - Retrieve all menu items
- `GET /api/menu/{id}` - Get specific menu item

### Order API
- `POST /api/order` - Create new order
- `GET /api/order` - Get all orders
- `GET /api/order/{id}` - Get specific order
- `POST /api/order/{orderId}/items` - Add items to order
- `PATCH /api/order/{id}/status` - Update order status

## Database Schema

### Entities
1. **MenuItem**
   - id (Primary Key)
   - itemName
   - description
   - price
   - imageUrl
   - available

2. **Order**
   - id (Primary Key)
   - customerName
   - customerPhone
   - customerEmail
   - deliveryAddress
   - status
   - totalAmount
   - specialInstructions
   - createdAt
   - updatedAt

3. **OrderItem**
   - id (Primary Key)
   - order (Foreign Key)
   - menuItem (Foreign Key)
   - quantity
   - unitPrice
   - subtotal

## Installation & Setup

### Backend Setup
```bash
cd backend
mvnw clean compile
mvnw spring-boot:run
```

### Frontend Setup
```bash
cd frontend
npm install --legacy-peer-deps
npm start
```

## Payment Integration
- M-Pesa payment simulation
- Real-time payment status updates
- Payment confirmation flow

## Order Flow
1. Browse menu
2. Add items to cart
3. Enter customer details
4. Process M-Pesa payment
5. Order confirmation
6. Real-time status tracking

## Future Enhancements
- Real M-Pesa integration
- Push notifications
- Admin dashboard
- Delivery tracking
- Customer reviews
- Loyalty program

## Location
**WAUMINI PLAZA, ROOFTOP**
Serving authentic Kenyan cuisine with modern technology.