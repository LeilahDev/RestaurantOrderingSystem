package com.techsavannah.restaurant.controller;

import com.techsavannah.restaurant.entity.MenuItem;
import com.techsavannah.restaurant.service.MenuItemService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/menu")
@CrossOrigin(origins = "*")
public class MenuItemController {

    @Autowired
    private MenuItemService menuItemService;

    @GetMapping
    public ResponseEntity<Map<String, Object>> getAllMenuItems() {
        List<MenuItem> items = menuItemService.getAllMenuItems();
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", items);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> getMenuItem(@PathVariable Long id) {
        return menuItemService.getMenuItemById(id)
                .map(item -> {
                    Map<String, Object> response = new HashMap<>();
                    response.put("success", true);
                    response.put("data", item);
                    return ResponseEntity.ok(response);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/search")
    public ResponseEntity<Map<String, Object>> searchMenu(@RequestParam String keyword) {
        List<MenuItem> items = menuItemService.searchMenuItems(keyword);
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", items);
        return ResponseEntity.ok(response);
    }

    @PostMapping
    public ResponseEntity<Map<String, Object>> createMenuItem(@RequestBody MenuItem menuItem) {
        MenuItem saved = menuItemService.saveMenuItem(menuItem);
        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("data", saved);
        return ResponseEntity.ok(response);
    }
}