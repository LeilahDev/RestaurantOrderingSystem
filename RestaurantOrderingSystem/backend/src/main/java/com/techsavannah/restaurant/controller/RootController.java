package com.techsavannah.restaurant.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class RootController {

    @GetMapping("/")
    public String welcome() {
        return "🍽️ Tech Savannah Restaurant API is running! Visit /swagger-ui.html for documentation.";
    }
}