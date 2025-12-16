package com.techsavannah.restaurant.repository;

import com.techsavannah.restaurant.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByCustomerPhone(String customerPhone);
    List<Order> findByStatus(String status);
    List<Order> findAllByOrderByCreatedAtDesc();
}