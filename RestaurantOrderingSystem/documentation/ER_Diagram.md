# Entity Relationship Diagram

## Tech Savannah Restaurant Ordering System

```
┌─────────────────┐         ┌─────────────────┐         ┌─────────────────┐
│    MenuItem     │         │   OrderItem     │         │     Order       │
├─────────────────┤         ├─────────────────┤         ├─────────────────┤
│ id (PK)         │◄────────┤ menuItem_id (FK)│         │ id (PK)         │
│ itemName        │         │ order_id (FK)   ├────────►│ customerName    │
│ description     │         │ quantity        │         │ customerPhone   │
│ price           │         │ unitPrice       │         │ customerEmail   │
│ imageUrl        │         │ subtotal        │         │ deliveryAddress │
│ available       │         │ id (PK)         │         │ status          │
│ createdAt       │         └─────────────────┘         │ totalAmount     │
│ updatedAt       │                                     │ specialInstr... │
└─────────────────┘                                     │ createdAt       │
                                                        │ updatedAt       │
                                                        └─────────────────┘
```

## Relationships

### MenuItem ↔ OrderItem (One-to-Many)
- One MenuItem can be in multiple OrderItems
- Each OrderItem references one MenuItem
- **Foreign Key**: OrderItem.menuItem_id → MenuItem.id

### Order ↔ OrderItem (One-to-Many)
- One Order can have multiple OrderItems
- Each OrderItem belongs to one Order
- **Foreign Key**: OrderItem.order_id → Order.id

## Entity Details

### MenuItem
- **Primary Key**: id (Long, Auto-generated)
- **Attributes**:
  - itemName: String (NOT NULL) - Name of the food item
  - description: Text - Detailed description
  - price: BigDecimal (NOT NULL) - Price in KES
  - imageUrl: String - URL to food image
  - available: Boolean - Item availability status
  - createdAt: LocalDateTime - Creation timestamp
  - updatedAt: LocalDateTime - Last update timestamp

### Order
- **Primary Key**: id (Long, Auto-generated)
- **Attributes**:
  - customerName: String (NOT NULL) - Customer full name
  - customerPhone: String (NOT NULL) - Phone number for M-Pesa
  - customerEmail: String - Optional email address
  - deliveryAddress: Text (NOT NULL) - Complete delivery address
  - status: String (NOT NULL) - Order status (PENDING, CONFIRMED, PREPARING, READY, DELIVERED)
  - totalAmount: BigDecimal (NOT NULL) - Total order amount
  - specialInstructions: Text - Optional special requests
  - createdAt: LocalDateTime - Order creation time
  - updatedAt: LocalDateTime - Last status update time

### OrderItem
- **Primary Key**: id (Long, Auto-generated)
- **Foreign Keys**:
  - menuItem_id: References MenuItem.id
  - order_id: References Order.id
- **Attributes**:
  - quantity: Integer (NOT NULL) - Number of items ordered
  - unitPrice: BigDecimal (NOT NULL) - Price per unit at time of order
  - subtotal: BigDecimal (NOT NULL) - quantity × unitPrice

## Business Rules

1. **Order Status Flow**: PENDING → CONFIRMED → PREPARING → READY → DELIVERED
2. **Total Calculation**: Order.totalAmount = SUM(OrderItem.subtotal)
3. **Price Preservation**: OrderItem.unitPrice preserves MenuItem.price at order time
4. **Cascade Operations**: Deleting an Order removes all associated OrderItems
5. **Availability Check**: Only available MenuItems can be ordered

## Indexes
```sql
-- Performance indexes
CREATE INDEX idx_order_status ON orders(status);
CREATE INDEX idx_order_created_at ON orders(created_at);
CREATE INDEX idx_order_customer_phone ON orders(customer_phone);
CREATE INDEX idx_menuitem_available ON menu_items(available);
```

## Sample Data Flow

1. **Menu Creation**: MenuItem records are pre-populated
2. **Order Placement**: 
   - Create Order with customer details
   - Create OrderItem records for each cart item
   - Calculate and update Order.totalAmount
3. **Status Updates**: Order.status progresses through workflow
4. **Order Completion**: Status reaches DELIVERED
