package com.project.ShelfLifeManager.repository;


import com.project.ShelfLifeManager.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;
@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    // Custom query method to find products by their expiration date.
    List<Product> findByExpirationDateBefore(LocalDate date);

    // New custom query method to find products expiring within a date range.
    List<Product> findByExpirationDateBetween(LocalDate startDate, LocalDate endDate);
}