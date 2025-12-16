package com.techsavannah.restaurant.service;

import com.techsavannah.restaurant.entity.Order;
import com.techsavannah.restaurant.entity.OrderItem;
import com.techsavannah.restaurant.entity.MenuItem;
import com.techsavannah.restaurant.repository.OrderRepository;
import com.techsavannah.restaurant.repository.OrderItemRepository;
import com.techsavannah.restaurant.repository.MenuItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class OrderService {

    @Autowired
    private OrderRepository orderRepository;

    @Autowired
    private OrderItemRepository orderItemRepository;

    @Autowired
    private MenuItemRepository menuItemRepository;

    public List<Order> getAllOrders() {
        return orderRepository.findAllByOrderByCreatedAtDesc();
    }

    public Optional<Order> getOrderById(Long id) {
        return orderRepository.findById(id);
    }

    public List<Order> getOrdersByCustomerPhone(String customerPhone) {
        return orderRepository.findByCustomerPhone(customerPhone);
    }

    public List<Order> getOrdersByStatus(String status) {
        return orderRepository.findByStatus(status);
    }

    public Order saveOrder(Order order) {
        return orderRepository.save(order);
    }

    public Order updateOrderStatus(Long orderId, String status) {
        Optional<Order> orderOpt = orderRepository.findById(orderId);
        if (orderOpt.isPresent()) {
            Order order = orderOpt.get();
            order.setStatus(status);
            return orderRepository.save(order);
        }
        return null;
    }

    public OrderItem addItemToOrder(Long orderId, Long menuItemId, Integer quantity) {
        Optional<Order> orderOpt = orderRepository.findById(orderId);
        Optional<MenuItem> menuItemOpt = menuItemRepository.findById(menuItemId);
        
        if (orderOpt.isPresent() && menuItemOpt.isPresent()) {
            Order order = orderOpt.get();
            MenuItem menuItem = menuItemOpt.get();
            
            OrderItem orderItem = new OrderItem();
            orderItem.setOrder(order);
            orderItem.setMenuItem(menuItem);
            orderItem.setQuantity(quantity);
            orderItem.setPriceAtOrder(menuItem.getPrice());
            
            return orderItemRepository.save(orderItem);
        }
        return null;
    }

    public void removeItemFromOrder(Long orderId, Long itemId) {
        orderItemRepository.deleteById(itemId);
    }

    public void deleteOrder(Long id) {
        orderRepository.deleteById(id);
    }
}