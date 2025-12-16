package com.techsavannah.restaurant.repository;

import com.techsavannah.restaurant.entity.MenuItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface MenuItemRepository extends JpaRepository<MenuItem, Long> {
    List<MenuItem> findByCategory(String category);
    List<MenuItem> findByAvailabilityTrue();
    List<MenuItem> findByItemNameContainingIgnoreCase(String keyword);
    
    @Query("SELECT m FROM MenuItem m WHERE LOWER(m.itemName) LIKE LOWER(CONCAT('%', :keyword, '%')) OR LOWER(m.description) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    List<MenuItem> searchByKeyword(@Param("keyword") String keyword);
}