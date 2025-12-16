# Tech Savannah Restaurant Ordering System

**Authentic Kenyan Cuisine Ordering Platform**

A comprehensive restaurant ordering system featuring both web and mobile applications, built for Tech Savannah Restaurant located at WAUMINI PLAZA, ROOFTOP.

## Project Structure

```
RestaurantOrderingSystem/
├── backend/                  # Spring Boot API server
│   ├── src/main/java/
│   ├── src/main/resources/
│   ├── pom.xml
│   └── README-backend.md
├── frontend/                 # React Native mobile app
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── README-frontend.md
├── documentation/
│   ├── Project_Report.md
│   ├── Postman_Collection.json
│   ├── ER_Diagram.md
│   └── UI_Screenshots/
└── README.md
```

## Features

### Menu Management
- Dynamic menu loading with authentic Kenyan dishes
- High-quality food images
- Detailed descriptions and pricing in KES

### Shopping Cart
- Add/remove items with quantity controls
- Real-time total calculation
- Persistent cart storage (mobile)

###  Payment Processing
- M-Pesa payment simulation
- Real-time payment status updates
- Payment confirmation flow

### Order Tracking
- 5-stage order progression
- Real-time status updates
- Visual progress indicators

###  User Experience
- Responsive design (web & mobile)
- Kenyan-themed UI with flag and colors
- Intuitive navigation and interactions

## Technology Stack

### Backend
- **Spring Boot 3.2.0** - REST API framework
- **Java 17** - Programming language
- **H2/MySQL** - Database systems
- **Maven** - Build tool
- **SpringDoc OpenAPI** - API documentation

### Frontend
- **React Native + Expo** - Mobile application
- **HTML5/CSS3/JavaScript** - Web interface
- **AsyncStorage** - Mobile data persistence
- **Fetch API** - HTTP client

## Quick Start

### Prerequisites
- Java 17+
- Node.js 16+
- Maven 3.6+

### Backend Setup
```bash
cd backend
mvnw clean compile
mvnw spring-boot:run
```
Server runs on: `http://localhost:8080`

### Frontend Setup
```bash
cd frontend
npm install --legacy-peer-deps
npm start
```

Choose platform:
- Press `w` for web
- Press `a` for Android
- Press `i` for iOS

## API Endpoints

### Menu API
- `GET /api/menu` - Get all menu items
- `GET /api/menu/{id}` - Get specific item

### Order API
- `POST /api/order` - Create order
- `GET /api/order/{id}` - Get order details
- `POST /api/order/{id}/items` - Add items to order
- `PATCH /api/order/{id}/status` - Update order status

## Kenyan Menu Items

- **Nyama Choma** - Grilled meat delicacy
- **Ugali** - Traditional cornmeal staple
- **Irio** - Mashed peas and potatoes
- **Samosa** - Crispy fried pastries
- **Mandazi** - Sweet fried bread
- **Pilau** - Spiced rice dish
- **Sukuma Wiki** - Collard greens
- **Githeri** - Corn and beans mix
- **Chapati** - Flatbread
- **Kachumbari** - Fresh tomato salad

## Order Flow

1. **Browse Menu** - View available Kenyan dishes
2. **Add to Cart** - Select items and quantities
3. **Customer Details** - Enter delivery information
4. **M-Pesa Payment** - Process payment via mobile money
5. **Order Confirmation** - Receive order confirmation
6. **Track Status** - Monitor order progress in real-time

## Development

### Backend Development
```bash
cd backend
mvnw spring-boot:run
# API available at http://localhost:8080
# H2 Console: http://localhost:8080/h2-console
```

### Frontend Development
```bash
cd frontend
npm start
# Follow Expo CLI instructions
```

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contact

**Tech Savannah Restaurant**
- Location: WAUMINI PLAZA, ROOFTOP
- Cuisine: Authentic Kenyan Food
- Technology: Modern Digital Ordering Platform

