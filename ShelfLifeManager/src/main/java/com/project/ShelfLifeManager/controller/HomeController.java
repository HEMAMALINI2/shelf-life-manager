package com.project.ShelfLifeManager.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@SuppressWarnings("unused")   // <-- add here
public class HomeController {

    @GetMapping("/")
    @SuppressWarnings("unused")   // <-- or add here for method
    public String home() {
        return "Shelf Life Manager Backend is Running 🚀";
    }
}
