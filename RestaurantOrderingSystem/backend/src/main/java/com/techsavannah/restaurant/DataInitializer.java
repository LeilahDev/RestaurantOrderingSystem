package com.techsavannah.restaurant;

import com.techsavannah.restaurant.entity.MenuItem;
import com.techsavannah.restaurant.entity.Order;
import com.techsavannah.restaurant.entity.OrderItem;
import com.techsavannah.restaurant.repository.MenuItemRepository;
import com.techsavannah.restaurant.repository.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import java.math.BigDecimal;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private MenuItemRepository menuItemRepository;
    
    @Autowired
    private OrderRepository orderRepository;

    @Override
    public void run(String... args) throws Exception {
        if (menuItemRepository.count() == 0) {
            // Kenyan Menu Items
            menuItemRepository.save(new MenuItem("Nyama Choma", "Grilled meat - Kenyan BBQ specialty", new BigDecimal("650.00"), "Main Course"));
            menuItemRepository.save(new MenuItem("Ugali", "Traditional maize meal staple", new BigDecimal("350.00"), "Main Course"));
            menuItemRepository.save(new MenuItem("Irio", "Kikuyu traditional dish with peas and potatoes", new BigDecimal("400.00"), "Main Course"));
            menuItemRepository.save(new MenuItem("Githeri", "Mixed beans and maize", new BigDecimal("300.00"), "Main Course"));
            menuItemRepository.save(new MenuItem("Samosa", "Fried pastry with savory filling", new BigDecimal("150.00"), "Appetizer"));
            menuItemRepository.save(new MenuItem("Mandazi", "East African dough pastries", new BigDecimal("100.00"), "Dessert"));
            menuItemRepository.save(new MenuItem("Chamachanga", "Traditional fruit juice", new BigDecimal("180.00"), "Beverage"));
            menuItemRepository.save(new MenuItem("Sukuma Wiki", "Collard greens Kenyan style", new BigDecimal("250.00"), "Side Dish"));
            menuItemRepository.save(new MenuItem("Pilau", "Spiced rice dish", new BigDecimal("450.00"), "Main Course"));
            menuItemRepository.save(new MenuItem("Chai", "Kenyan spiced tea", new BigDecimal("120.00"), "Beverage"));

            // Sample Orders
            Order order1 = new Order("Grace Kipchoge", "+254712345678", "Nairobi, Kilimani");
            order1.addItem(new OrderItem(menuItemRepository.findById(1L).get(), 2));
            order1.addItem(new OrderItem(menuItemRepository.findById(2L).get(), 1));
            order1.calculateTotalAmount();
            orderRepository.save(order1);

            Order order2 = new Order("John Mwangi", "+254723456789", "Nairobi, Westlands");
            order2.addItem(new OrderItem(menuItemRepository.findById(3L).get(), 1));
            order2.addItem(new OrderItem(menuItemRepository.findById(5L).get(), 3));
            order2.calculateTotalAmount();
            orderRepository.save(order2);

            System.out.println("🍽 Sample Kenyan restaurant data loaded successfully!");
        }
    }
}