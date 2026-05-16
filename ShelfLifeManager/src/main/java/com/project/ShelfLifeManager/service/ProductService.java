package com.project.ShelfLifeManager.service;

import com.project.ShelfLifeManager.model.Product;
import com.project.ShelfLifeManager.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.scheduling.annotation.Scheduled;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class ProductService {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private AlertService alertService;

    // --- CRUD operations ---

    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    public Optional<Product> getProductById(Long id) {
        return productRepository.findById(id);
    }

    public Product createProduct(Product product) {
        return productRepository.save(product);
    }

    public Product updateProduct(Long id, Product updatedProduct) {
        return productRepository.findById(id).map(product -> {
            product.setName(updatedProduct.getName());
            product.setExpirationDate(updatedProduct.getExpirationDate());
            product.setQuantity(updatedProduct.getQuantity());
            product.setCategory(updatedProduct.getCategory());
            return productRepository.save(product);
        }).orElse(null);
    }

    public void deleteProduct(Long id) {
        productRepository.deleteById(id);
    }

    // --- Custom business logic ---

    public List<Product> getExpiringProducts(LocalDate date) {
        return productRepository.findByExpirationDateBefore(date);
    }

    /**
     * This scheduled task runs daily at midnight to check for expiring products.
     * It finds all products expiring 3 to 4 days from now and creates an alert for each.
     */
    @Scheduled(cron = "0 0 0 * * ?") // Runs every day at midnight
    public void generateExpiringProductAlerts() {
        LocalDate threeDaysFromNow = LocalDate.now().plusDays(3);
        LocalDate fourDaysFromNow = LocalDate.now().plusDays(4);

        List<Product> expiringProducts = productRepository.findByExpirationDateBetween(threeDaysFromNow, fourDaysFromNow);

        expiringProducts.forEach(product -> {
            String message = String.format("Product '%s' is expiring on %s.", product.getName(), product.getExpirationDate());
            alertService.createAlert(message, product);
        });
    }
}