package com.project.ShelfLifeManager.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity // Marks this class as a JPA entity, mapped to a database table.
@Table(name = "products") // Specifies the name of the database table.
public class Product {

    @Id // Specifies the primary key of the entity.
    @GeneratedValue(strategy = GenerationType.IDENTITY) // Configures the way the primary key is generated.
    private Long id;

    @Column(nullable = false) // Defines a column and specifies it cannot be null.
    private String name;

    @Column(name = "expiration_date", nullable = false)
    private LocalDate expirationDate;

    @Column
    private int quantity;

    @Column
    private String category;

    // --- Constructors ---
    public Product() {}

    public Product(String name, LocalDate expirationDate, int quantity, String category) {
        this.name = name;
        this.expirationDate = expirationDate;
        this.quantity = quantity;
        this.category = category;
    }

    // --- Getters and Setters ---
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public LocalDate getExpirationDate() {
        return expirationDate;
    }

    public void setExpirationDate(LocalDate expirationDate) {
        this.expirationDate = expirationDate;
    }

    public int getQuantity() {
        return quantity;
    }

    public void setQuantity(int quantity) {
        this.quantity = quantity;
    }

    public String getCategory() {
        return category;
    }

    // Corrected setter to handle null values and assign the result
    public void setCategory(String category) {
        if (category != null) {
            this.category = category.replace(" ", "_").toUpperCase();
        } else {
            this.category = null;
        }
    }
}
