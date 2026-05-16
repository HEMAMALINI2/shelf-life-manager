package com.project.ShelfLifeManager.model;

import com.fasterxml.jackson.annotation.JsonIgnore; // Import this class
import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "alerts")
public class Alert {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String message;

    @Column(name = "alert_date", nullable = false)
    private LocalDate alertDate;

    // Establishes a many-to-one relationship with the Product entity.
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "product_id", nullable = false)
    @JsonIgnore // Add this annotation to prevent circular references
    private Product product;

    // --- Constructors ---
    public Alert() {}

    public Alert(String message, LocalDate alertDate, Product product) {
        this.message = message;
        this.alertDate = alertDate;
        this.product = product;
    }

    // --- Getters and Setters ---
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public LocalDate getAlertDate() {
        return alertDate;
    }

    public void setAlertDate(LocalDate alertDate) {
        this.alertDate = alertDate;
    }

    public Product getProduct() {
        return product;
    }

    public void setProduct(Product product) {
        this.product = product;
    }
}
